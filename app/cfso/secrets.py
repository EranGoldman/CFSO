"""Sealed secrets. The Fernet key is a file outside the site directory, never an environment variable."""

from __future__ import annotations

import getpass
import os
import sys
from pathlib import Path

from cryptography.fernet import Fernet, InvalidToken

# Plaintext copies of these names are refused. STRIPE_PRICE_ID is a price id, not a key.
SEALED_NAMES = (
    "STRIPE_SECRET_KEY",
    "STRIPE_WEBHOOK_SECRET",
    "SMTP_PASSWORD",
)
# File names inside the keys directory. The container mounts that directory at /run/secrets.
SEALED_FILES = {
    "STRIPE_SECRET_KEY": "stripe_secret_key",
    "STRIPE_WEBHOOK_SECRET": "stripe_webhook_secret",
    "SMTP_PASSWORD": "smtp_password",
}
KEY_FILENAME = "fernet.key"
FERNET_KEY_ENV = "CFSO_FERNET_KEY"
FERNET_KEY_FILE = "CFSO_FERNET_KEY_FILE"


def reject_key_in_environment() -> None:
    if os.environ.get(FERNET_KEY_ENV, "").strip():
        raise RuntimeError(
            "CFSO_FERNET_KEY must not be set. Point CFSO_FERNET_KEY_FILE at a key file outside the site directory."
        )


def read_secret(name: str) -> str:
    """Return a sealed secret. An empty file variable means the secret is unset."""
    if name not in SEALED_NAMES:
        raise RuntimeError(f"{name} is not a sealed secret.")
    file_var = name + "_FILE"
    path = os.environ.get(file_var, "").strip()
    inline = os.environ.get(name, "")
    if inline.strip():
        raise RuntimeError(
            f"{name} must not be set in the environment. Seal it and set {file_var}. Do not put the Fernet key in .env."
        )
    if not path:
        return ""
    return _open_sealed(Path(path), file_var)


def _open_sealed(path: Path, label: str) -> str:
    reject_key_in_environment()
    token = _read_private(path, label).strip()
    if not token:
        raise RuntimeError(f"{label} is empty.")
    try:
        text = token.decode("ascii")
    except UnicodeDecodeError as exc:
        raise RuntimeError(f"{label} is not a Fernet token.") from exc
    if not text.startswith("gAAAA"):
        raise RuntimeError(f"{label} is not a Fernet token. Seal the secret. Do not store it as plain text.")
    key_path = os.environ.get(FERNET_KEY_FILE, "").strip()
    if not key_path:
        raise RuntimeError(
            "CFSO_FERNET_KEY_FILE must point at the Fernet key. The key stays outside the site directory and out of .env."
        )
    key = _read_private(Path(key_path), FERNET_KEY_FILE)
    try:
        plain = Fernet(key.strip()).decrypt(text.encode("ascii"))
    except (InvalidToken, ValueError, TypeError) as exc:
        raise RuntimeError(f"Could not open {label}. The Fernet key does not match that file.") from exc
    try:
        return plain.decode("utf-8")
    except UnicodeDecodeError as exc:
        raise RuntimeError(f"{label} did not open as text.") from exc


def _read_private(path: Path, label: str) -> bytes:
    if not path.is_absolute():
        raise RuntimeError(f"{label} must be an absolute path.")
    try:
        info = path.lstat()
    except OSError as exc:
        raise RuntimeError(f"{label} is missing or unreadable.") from exc
    if not path.is_file() or path.is_symlink():
        raise RuntimeError(f"{label} must be a regular file, not a symlink.")
    if info.st_mode & 0o077:
        raise RuntimeError(f"{label} must be mode 600 so other users cannot read it.")
    try:
        return path.read_bytes()
    except OSError as exc:
        raise RuntimeError(f"The app user cannot read {label}.") from exc


def _assert_outside_site(path: Path) -> None:
    resolved = path.resolve()
    app_root = Path(__file__).resolve().parents[1]
    site_root = app_root.parent
    inside_app = resolved.is_relative_to(app_root)
    site_is_checkout = (site_root / "docker-compose.yml").is_file() and resolved.is_relative_to(site_root)
    if inside_app or site_is_checkout:
        raise RuntimeError(
            "Refusing to write a key or sealed secret inside the site directory. Use /opt/cfso.online-keys on the server."
        )


def _create_private(path: Path) -> int:
    _assert_outside_site(path)
    if not path.parent.is_dir():
        raise RuntimeError(f"Create {path.parent} first, owned by uid 10001, mode 700.")
    flags = os.O_WRONLY | os.O_CREAT | os.O_EXCL
    if hasattr(os, "O_NOFOLLOW"):
        flags |= os.O_NOFOLLOW
    try:
        return os.open(path, flags, 0o600)
    except FileExistsError as exc:
        raise RuntimeError(f"{path} already exists. Refusing to replace it.") from exc
    except OSError as exc:
        raise RuntimeError(f"Could not create {path}.") from exc


def write_key(path: Path) -> None:
    fd = _create_private(path)
    try:
        os.write(fd, Fernet.generate_key() + b"\n")
    finally:
        os.close(fd)
    os.chmod(path, 0o600)


def seal(key_path: Path, output: Path, secret: str, replace: bool = False) -> None:
    if secret == "" or "\n" in secret or "\r" in secret:
        raise RuntimeError("Refusing an empty secret or one with a line break.")
    key = _read_private(key_path, "Fernet key")
    token = Fernet(key.strip()).encrypt(secret.encode("utf-8")) + b"\n"
    if replace and output.exists():
        _replace_private(output, token)
        return
    fd = _create_private(output)
    try:
        os.write(fd, token)
    finally:
        os.close(fd)
    os.chmod(output, 0o600)


def _replace_private(path: Path, payload: bytes) -> None:
    _assert_outside_site(path)
    if path.is_symlink() or not path.is_file():
        raise RuntimeError(f"{path} must be a regular file, not a symlink.")
    tmp = path.with_name(path.name + ".tmp")
    flags = os.O_WRONLY | os.O_CREAT | os.O_EXCL
    if hasattr(os, "O_NOFOLLOW"):
        flags |= os.O_NOFOLLOW
    try:
        fd = os.open(tmp, flags, 0o600)
    except FileExistsError as exc:
        raise RuntimeError(f"{tmp} is in the way. Remove that temporary file and run this again.") from exc
    try:
        os.write(fd, payload)
        os.fsync(fd)
    except Exception:
        os.close(fd)
        os.unlink(tmp)
        raise
    os.close(fd)
    os.chmod(tmp, 0o600)
    os.replace(tmp, path)
    os.chmod(path, 0o600)


def parse_choice(line: str) -> str:
    text = line.strip()
    if text.isdigit():
        index = int(text)
        if 1 <= index <= len(SEALED_NAMES):
            return SEALED_NAMES[index - 1]
    upper = text.upper()
    if upper in SEALED_FILES:
        return upper
    raise RuntimeError("Pick a number from the list, or the secret name.")


def store_sealed(keys_dir: Path, name: str, secret: str, replace: bool = False) -> Path:
    keys_dir = keys_dir.expanduser().resolve()
    if name not in SEALED_FILES:
        raise RuntimeError(f"{name} is not a sealed secret.")
    key_path = keys_dir / KEY_FILENAME
    if not key_path.is_file():
        raise RuntimeError(f"Fernet key is missing at {key_path}. Create it with: python -m cfso.secrets keygen {key_path}")
    output = keys_dir / SEALED_FILES[name]
    seal(key_path, output, secret, replace=replace)
    return output


def run_choose(keys_dir: Path, *, tty: bool | None = None) -> int:
    keys_dir = keys_dir.expanduser().resolve()
    interactive = sys.stdin.isatty() if tty is None else tty
    if not interactive:
        raise RuntimeError("Run this in a terminal. Do not pass the secret on the command line.")
    if not keys_dir.is_dir():
        raise RuntimeError(f"Create {keys_dir} first, owned by uid 10001, mode 700.")
    print("Which secret should be sealed?")
    for index, name in enumerate(SEALED_NAMES, start=1):
        filename = SEALED_FILES[name]
        state = "already sealed" if (keys_dir / filename).is_file() else "empty"
        print(f"  {index}. {name}  ({filename}, {state})")
    print("Press Enter to stop.")
    picked = input("Number: ")
    if not picked.strip():
        print("Nothing was written.")
        return 0
    name = parse_choice(picked)
    output = keys_dir / SEALED_FILES[name]
    replace = False
    if output.exists():
        answer = input(f"{output.name} already exists. Replace it? [y/N] ")
        if answer.strip().lower() != "y":
            print("Nothing was written.")
            return 0
        replace = True
    secret = getpass.getpass("Value (nothing is shown): ")
    again = getpass.getpass("Value again: ")
    if secret != again:
        raise RuntimeError("Those did not match. Nothing was written.")
    store_sealed(keys_dir, name, secret, replace=replace)
    print(f"Sealed {name} into {output}.")
    return 0


def _keys_dir_from_args(args: list[str]) -> Path:
    if len(args) == 1:
        return Path(args[0])
    if len(args) > 1:
        raise RuntimeError("Pass only the keys directory.")
    for candidate in (Path("/keys"), Path("/opt/cfso.online-keys")):
        if (candidate / KEY_FILENAME).is_file():
            return candidate
    return Path("/opt/cfso.online-keys")


def main(argv: list[str] | None = None) -> int:
    args = list(sys.argv[1:] if argv is None else argv)
    try:
        if args[:1] == ["keygen"] and len(args) == 2:
            write_key(Path(args[1]))
            print(f"Wrote a new Fernet key to {args[1]}. It is not in .env. Keep this file.")
            return 0
        if args[:1] == ["seal"] and len(args) == 3:
            secret = getpass.getpass("Value (nothing is shown): ")
            again = getpass.getpass("Value again: ")
            if secret != again:
                raise RuntimeError("Those did not match. Nothing was written.")
            seal(Path(args[1]), Path(args[2]), secret)
            print(f"Sealed the secret into {args[2]}.")
            return 0
        if args[:1] == ["choose"]:
            return run_choose(_keys_dir_from_args(args[1:]))
    except RuntimeError as exc:
        print(str(exc), file=sys.stderr)
        return 1
    print(
        "usage:\n"
        "  python -m cfso.secrets keygen KEY_FILE\n"
        "  python -m cfso.secrets choose [KEYS_DIR]\n"
        "  python -m cfso.secrets seal KEY_FILE OUTPUT_FILE",
        file=sys.stderr,
    )
    return 2


if __name__ == "__main__":
    raise SystemExit(main())

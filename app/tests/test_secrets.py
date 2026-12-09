import os
from pathlib import Path

import pytest

from cfso.secrets import parse_choice, read_secret, run_choose, seal, store_sealed, write_key


def test_sealed_secret_opens(monkeypatch, tmp_path):
    key = tmp_path / "fernet.key"
    sealed = tmp_path / "stripe_secret_key"
    write_key(key)
    seal(key, sealed, "sk_test_example")
    monkeypatch.delenv("STRIPE_SECRET_KEY", raising=False)
    monkeypatch.delenv("CFSO_FERNET_KEY", raising=False)
    monkeypatch.setenv("CFSO_FERNET_KEY_FILE", str(key))
    monkeypatch.setenv("STRIPE_SECRET_KEY_FILE", str(sealed))
    assert read_secret("STRIPE_SECRET_KEY") == "sk_test_example"
    assert key.stat().st_mode & 0o077 == 0
    assert sealed.stat().st_mode & 0o077 == 0


def test_plaintext_env_is_refused(monkeypatch):
    monkeypatch.setenv("SMTP_PASSWORD", "mailbox-secret")
    with pytest.raises(RuntimeError, match="must not be set"):
        read_secret("SMTP_PASSWORD")


def test_fernet_key_in_the_environment_is_refused(monkeypatch, tmp_path):
    key = tmp_path / "fernet.key"
    sealed = tmp_path / "smtp_password"
    write_key(key)
    seal(key, sealed, "mailbox-secret")
    monkeypatch.delenv("SMTP_PASSWORD", raising=False)
    monkeypatch.setenv("CFSO_FERNET_KEY", key.read_text().strip())
    monkeypatch.setenv("CFSO_FERNET_KEY_FILE", str(key))
    monkeypatch.setenv("SMTP_PASSWORD_FILE", str(sealed))
    with pytest.raises(RuntimeError, match="must not be set"):
        read_secret("SMTP_PASSWORD")


def test_plaintext_file_is_refused(monkeypatch, tmp_path):
    key = tmp_path / "fernet.key"
    sealed = tmp_path / "stripe_webhook_secret"
    write_key(key)
    fd = os.open(sealed, os.O_WRONLY | os.O_CREAT | os.O_EXCL, 0o600)
    try:
        os.write(fd, b"whsec_test_example\n")
    finally:
        os.close(fd)
    monkeypatch.delenv("STRIPE_WEBHOOK_SECRET", raising=False)
    monkeypatch.delenv("CFSO_FERNET_KEY", raising=False)
    monkeypatch.setenv("CFSO_FERNET_KEY_FILE", str(key))
    monkeypatch.setenv("STRIPE_WEBHOOK_SECRET_FILE", str(sealed))
    with pytest.raises(RuntimeError, match="not a Fernet token"):
        read_secret("STRIPE_WEBHOOK_SECRET")


def test_loose_key_file_is_refused(monkeypatch, tmp_path):
    key = tmp_path / "fernet.key"
    sealed = tmp_path / "stripe_secret_key"
    write_key(key)
    seal(key, sealed, "sk_test_example")
    os.chmod(key, 0o644)
    monkeypatch.delenv("STRIPE_SECRET_KEY", raising=False)
    monkeypatch.delenv("CFSO_FERNET_KEY", raising=False)
    monkeypatch.setenv("CFSO_FERNET_KEY_FILE", str(key))
    monkeypatch.setenv("STRIPE_SECRET_KEY_FILE", str(sealed))
    with pytest.raises(RuntimeError, match="mode 600"):
        read_secret("STRIPE_SECRET_KEY")


def test_symlink_is_refused(monkeypatch, tmp_path):
    key = tmp_path / "fernet.key"
    sealed = tmp_path / "stripe_secret_key"
    write_key(key)
    seal(key, sealed, "sk_test_example")
    link = tmp_path / "linked"
    link.symlink_to(sealed)
    monkeypatch.delenv("STRIPE_SECRET_KEY", raising=False)
    monkeypatch.delenv("CFSO_FERNET_KEY", raising=False)
    monkeypatch.setenv("CFSO_FERNET_KEY_FILE", str(key))
    monkeypatch.setenv("STRIPE_SECRET_KEY_FILE", str(link))
    with pytest.raises(RuntimeError, match="symlink"):
        read_secret("STRIPE_SECRET_KEY")


def test_choose_seals_the_picked_secret(monkeypatch, tmp_path, capsys):
    write_key(tmp_path / "fernet.key")
    answers = iter(["1"])
    typed = iter(["sk_test_from_menu", "sk_test_from_menu"])
    monkeypatch.setattr("builtins.input", lambda prompt="": next(answers))
    monkeypatch.setattr("cfso.secrets.getpass.getpass", lambda prompt="": next(typed))
    assert run_choose(tmp_path, tty=True) == 0
    monkeypatch.delenv("STRIPE_SECRET_KEY", raising=False)
    monkeypatch.delenv("CFSO_FERNET_KEY", raising=False)
    monkeypatch.setenv("CFSO_FERNET_KEY_FILE", str(tmp_path / "fernet.key"))
    monkeypatch.setenv("STRIPE_SECRET_KEY_FILE", str(tmp_path / "stripe_secret_key"))
    assert read_secret("STRIPE_SECRET_KEY") == "sk_test_from_menu"
    assert b"sk_test_from_menu" not in capsys.readouterr().out.encode()


def test_choose_replaces_only_after_yes(monkeypatch, tmp_path):
    write_key(tmp_path / "fernet.key")
    store_sealed(tmp_path, "SMTP_PASSWORD", "first-secret")
    answers = iter(["3", "n"])
    monkeypatch.setattr("builtins.input", lambda prompt="": next(answers))
    monkeypatch.setattr("cfso.secrets.getpass.getpass", lambda prompt="": (_ for _ in ()).throw(AssertionError("prompted")))
    assert run_choose(tmp_path, tty=True) == 0
    monkeypatch.delenv("SMTP_PASSWORD", raising=False)
    monkeypatch.delenv("CFSO_FERNET_KEY", raising=False)
    monkeypatch.setenv("CFSO_FERNET_KEY_FILE", str(tmp_path / "fernet.key"))
    monkeypatch.setenv("SMTP_PASSWORD_FILE", str(tmp_path / "smtp_password"))
    assert read_secret("SMTP_PASSWORD") == "first-secret"


def test_choose_replaces_after_yes(monkeypatch, tmp_path):
    write_key(tmp_path / "fernet.key")
    store_sealed(tmp_path, "STRIPE_WEBHOOK_SECRET", "whsec_old")
    answers = iter(["2", "y"])
    typed = iter(["whsec_new", "whsec_new"])
    monkeypatch.setattr("builtins.input", lambda prompt="": next(answers))
    monkeypatch.setattr("cfso.secrets.getpass.getpass", lambda prompt="": next(typed))
    assert run_choose(tmp_path, tty=True) == 0
    monkeypatch.delenv("STRIPE_WEBHOOK_SECRET", raising=False)
    monkeypatch.delenv("CFSO_FERNET_KEY", raising=False)
    monkeypatch.setenv("CFSO_FERNET_KEY_FILE", str(tmp_path / "fernet.key"))
    monkeypatch.setenv("STRIPE_WEBHOOK_SECRET_FILE", str(tmp_path / "stripe_webhook_secret"))
    assert read_secret("STRIPE_WEBHOOK_SECRET") == "whsec_new"
    assert not (tmp_path / "stripe_webhook_secret.tmp").exists()


def test_choice_accepts_a_number_or_a_name():
    assert parse_choice("2") == "STRIPE_WEBHOOK_SECRET"
    assert parse_choice("smtp_password") == "SMTP_PASSWORD"
    with pytest.raises(RuntimeError):
        parse_choice("9")


def test_refuses_to_write_the_key_inside_the_site():
    inside = Path(__file__).resolve().parents[2] / "fernet.key"
    with pytest.raises(RuntimeError, match="site directory"):
        write_key(inside)
    assert not inside.exists()

#!/usr/bin/env python3
"""Pick a secret from the list, type the value, and seal it with the Fernet key.

Nothing you type is shown, and the value is not stored in .env.
Run it from the site directory:

    .venv/bin/python scripts/seal_secret.py /opt/cfso.online-keys

On the server, the app image is the copy that has the Fernet library:

    docker compose run --rm --no-deps --entrypoint python \\
      -v /opt/cfso.online-keys:/keys \\
      app -m cfso.secrets choose /keys
"""

from __future__ import annotations

import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "app"))

from cfso.secrets import main  # noqa: E402


if __name__ == "__main__":
    raise SystemExit(main(["choose", *sys.argv[1:]]))

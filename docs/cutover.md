# Cutover notes for cfso.online

The stack runs beside swoofli in its own directory and its own Compose project. Host nginx keeps 80 and 443 and proxies to the Docker name `cfso-web`.

## Try it on this computer

Docker is not required for the parent-account checks.

```bash
python3 -m venv .venv
.venv/bin/pip install -r app/requirements-dev.txt
.venv/bin/pytest
PYTHONPATH=app .venv/bin/python scripts/split_site.py --lessons _lessons --catalog app/cfso/data/catalog.json
```

To click through the pages, copy `.env.example` to `.env`, set `SECRET_KEY` and `AUTH_INTERNAL_TOKEN` (each at least 32 characters), set `PUBLIC_BASE_URL=http://127.0.0.1:5000`, then:

```bash
cd app
DATABASE_URL=sqlite:////tmp/cfso-dev.db ../.venv/bin/alembic upgrade head
DATABASE_URL=sqlite:////tmp/cfso-dev.db ../.venv/bin/gunicorn --bind 127.0.0.1:5000 wsgi:app
```

Load the variables from `.env` into the shell first, or `gunicorn` will refuse to start. On `127.0.0.1` the verification link is shown on the register page because no SMTP host is set. On `https://cfso.online` that link is only emailed.

Checkout stays closed until `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `STRIPE_PRICE_ID`, and `LEGAL_READY=true` are all set. Leave `LEGAL_READY` false until the privacy, terms, and refund pages have real text.

`ADMIN_EMAILS` is a comma-separated list of parent emails. Those parents, after they verify and log in, can open `/admin`. Leave it empty and the desk stays closed for everyone.

## On the VPS

1. Leave swoofli, changr, gsaq, and the host nginx vhosts as they are. Do not join their Compose networks.
2. Use `/opt/cfso.online` only. Copy `.env.example` to `.env` and fill the secrets. `PUBLIC_BASE_URL` is `https://cfso.online` only after DNS moves. Until then use the staging name.
3. A push to `main` runs `.github/workflows/deploy.yml`. It builds the lessons and starts `app` and `web` in the `cfso` project. Check from the server:

```bash
docker compose exec -T app python -c "import urllib.request; urllib.request.urlopen('http://cfso-web:8080/healthz', timeout=5)"
```

4. Run `deploy/nginx/setup-cfso-online.sh` as root. It adds only the `cfso.online` vhost. Do not edit the swoofli, changr, or gsaq vhosts.
5. Paid lesson URLs must return 401 or 403 when you are logged out, and the home page must still load if you stop the `app` container. That is the fail-closed check.
6. Take one backup and run the restore drill in `docs/restore-drill.md` before you send any parent to the new host.
7. When the staging name looks right, point DNS for `cfso.online` at this VPS.

The price the parent pays is the Stripe Price in `STRIPE_PRICE_ID`. It is not written in this repository.

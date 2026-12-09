# Cutover notes for cfso.online

GitHub Pages keeps serving https://cfso.online until you change DNS. This stack does not publish host ports and does not attach to the proxy that serves changr.eu. Fill in the proxy block in `docker-compose.yml` only after you have read the live changr compose file.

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

1. Leave the changr.eu containers, ports, and certificates as they are.
2. Copy this project beside it. Copy `.env.example` to `.env` and fill the secrets. `PUBLIC_BASE_URL` is `https://cfso.online` only after DNS moves. Until then use the staging name.
3. Build the lessons into the public and paid volumes:

```bash
docker compose --profile build run --rm jekyll-build
```

4. Start the app and the static server. They listen on the `cfso_internal` network only.

```bash
docker compose up -d app web
```

5. Point the existing proxy at `web:8080` on a shared external network. Uncomment the proxy block in `docker-compose.yml` and set the network name you found on the host. Reload the proxy config. Do not add a host port.
6. Paid lesson URLs must return 401 or 403 when you are logged out, and the home page must still load if you stop the `app` container. That is the fail-closed check.
7. Take one backup and run the restore drill in `docs/restore-drill.md` before you send any parent to the new host.
8. When the staging name looks right, change the DNS for `cfso.online` from GitHub Pages to the VPS. The `CNAME` file can stay until Pages is turned off, so you can switch DNS back.
9. After DNS moves, turn off the GitHub Pages workflow or the site will fight the new host for the same name.

The price the parent pays is the Stripe Price in `STRIPE_PRICE_ID`. It is not written in this repository.

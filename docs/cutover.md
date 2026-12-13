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

Checkout stays closed until the sealed Stripe files, `STRIPE_PRICE_ID`, and `LEGAL_READY=true` are all set. `.env` is for switches and the price id. It must not contain `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `SMTP_PASSWORD`, or a Fernet key. A deploy refuses to start if those plaintext names are filled in. Do not commit `.env`.

The Fernet key stays in `/opt/cfso.online-keys`, which is outside the site directory, so a deploy cannot replace it. Create that directory once, before the first sealed secret:

```bash
sudo mkdir -p /opt/cfso.online-keys
sudo chown 10001:10001 /opt/cfso.online-keys
sudo chmod 700 /opt/cfso.online-keys
```

Then make the Fernet key once, and seal each value with the menu. The prompts do not echo. Nothing you type is written into `.env`.

`docker compose run` uses the app image, not the files sitting in `/opt/cfso.online`. Rebuild that image after `app/cfso/secrets.py` is on the server, or Python reports `No module named cfso.secrets`.

```bash
cd /opt/cfso.online
test -f app/cfso/secrets.py
docker compose build app
docker compose run --rm --no-deps --entrypoint python \
  -w /opt/cfso \
  -v /opt/cfso.online-keys:/keys \
  app -m cfso.secrets keygen /keys/fernet.key
docker compose run --rm --no-deps --entrypoint python \
  -w /opt/cfso \
  -v /opt/cfso.online-keys:/keys \
  app -m cfso.secrets choose /keys
```

The menu lists `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, and `SMTP_PASSWORD`. Pick a number, type the value twice, and the sealed file is written next to `fernet.key`. Run `choose` again for the next secret. If that file already exists, the menu asks before it replaces it.

Compose mounts that directory at `/run/secrets` inside the app container, read-only. After the files exist, set these lines in `.env` to the container paths:

```
CFSO_FERNET_KEY_FILE=/run/secrets/fernet.key
STRIPE_SECRET_KEY_FILE=/run/secrets/stripe_secret_key
STRIPE_WEBHOOK_SECRET_FILE=/run/secrets/stripe_webhook_secret
SMTP_PASSWORD_FILE=/run/secrets/smtp_password
```

Losing `fernet.key` means those sealed files cannot be opened. Keep a second copy with the age backup identity, on paper, outside the site directory and outside the backup folder.

In the Stripe Dashboard, create a one-time Price of EUR 35 and put its id in `STRIPE_PRICE_ID`. That id is not a key. Point a webhook at `https://cfso.online/webhooks/stripe` (use the staging name until DNS moves) for `checkout.session.completed`, `checkout.session.async_payment_succeeded`, and `charge.refunded`. Seal the endpoint's signing secret as `stripe_webhook_secret`, and the secret key as `stripe_secret_key`.

The privacy, terms, and refund pages are `/privacy`, `/terms`, and `/refunds`. Read them, set `CONTACT_EMAIL` to the address parents should write to, then set `LEGAL_READY=true`.

`SECRET_KEY` and `AUTH_INTERNAL_TOKEN` still live in `.env` because the process has to boot before it can open a sealed file. Keep that file mode `600`. They are not Stripe keys and they are not the mailbox password.

`ADMIN_EMAILS` is a comma-separated list of parent emails. Those parents, after they verify and log in, can open `/admin`. Leave it empty and the desk stays closed for everyone.

On `/admin`, open a parent to add a manual certificate credit. Every account is a family account: one paid purchase opens the paid chapters to every nickname and adds one certificate credit, used when a nickname passes the final exam. Use the manual grant for a bank transfer or a gift, never for a card payment. The grant is stored as a purchase with price id `operator-manual`, and the same page has an Undo button while the credit is still unused.

## Daily cleanup of unverified accounts

A parent who registers and never verifies the email is deleted 48 hours after `created_at`, but only when the account has no purchase row and no nickname. Verification lives in `parents.email_verified_at`; `NULL` means unverified. The app does not run its own scheduler, so use host cron with the one-shot Compose service, the same pattern as backups. `deploy/cron/cfso-cleanup` holds the line; install it once on the host:

```bash
cd /opt/cfso.online
sudo cp deploy/cron/cfso-cleanup /etc/cron.d/cfso-cleanup
sudo chmod 0644 /etc/cron.d/cfso-cleanup
```

It runs at 04:17 every day. Each run logs `Purged N unverified parent account(s)`. A zero is normal. The service reads `.env`, so it purges the same `DATABASE_URL` the app uses. Run it once by hand after the first deploy and check the log line.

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

The price the parent pays is the Stripe Price in `STRIPE_PRICE_ID`. Keep it at EUR 35, the price shown on the site.

#!/bin/sh
# Add the cfso.online vhost on the VPS, test it, then request HTTPS.
# Run on changr.eu as root, after the cfso-web container is up:
#   sudo CERTBOT_EMAIL=you@example.com /opt/cfso.online/deploy/nginx/setup-cfso-online.sh
# DNS for cfso.online must already point at this machine before the certificate step.
# This script writes only /etc/nginx/sites-available/cfso.online.
# The origin is the Docker name cfso-web, not a host port.
set -eu

domain=cfso.online
avail=/etc/nginx/sites-available/cfso.online
enabled=/etc/nginx/sites-enabled/cfso.online
webroot=/var/www/html
project=/opt/cfso.online
email="${CERTBOT_EMAIL:-}"

if [ "$(id -u)" -ne 0 ]; then
  echo "Run this as root." >&2
  exit 1
fi
if [ -z "$email" ]; then
  echo "Set CERTBOT_EMAIL to an address you read." >&2
  exit 1
fi
command -v nginx >/dev/null
command -v curl >/dev/null
command -v certbot >/dev/null
command -v docker >/dev/null
command -v python3 >/dev/null

if ! docker inspect cfso-web >/dev/null 2>&1; then
  echo "Container cfso-web is not running." >&2
  exit 1
fi
docker compose --project-directory "$project" --env-file "$project/.env" --profile edge up -d dns
python3 - <<'PY'
import socket
import struct
import sys
import time

name = "cfso-web"
header = b"\x12\x34\x01\x00\x00\x01\x00\x00\x00\x00\x00\x00"
qname = b"".join(bytes([len(part)]) + part.encode() for part in name.split(".")) + b"\x00"
msg = header + qname + b"\x00\x01\x00\x01"
last = "no answer"
for _ in range(12):
    sock = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
    sock.settimeout(5)
    try:
        sock.sendto(msg, ("127.0.0.1", 5353))
        data, _addr = sock.recvfrom(512)
    except OSError as exc:
        last = str(exc)
        time.sleep(5)
        continue
    rcode = data[3] & 0x0F
    answers = struct.unpack("!H", data[6:8])[0]
    if rcode == 0 and answers >= 1:
        print("cfso-web resolves")
        raise SystemExit(0)
    last = f"rcode {rcode}, answers {answers}"
    time.sleep(5)
sys.exit("Docker DNS lookup for cfso-web failed (" + last + ")")
PY

if [ -L "$enabled" ]; then
  current=$(readlink -f "$enabled")
  if [ "$current" != "$avail" ]; then
    echo "$enabled points at ${current}. Refusing to retarget it." >&2
    exit 1
  fi
elif [ -e "$enabled" ]; then
  echo "$enabled exists and is not a symlink. Refusing to replace it." >&2
  exit 1
fi

mkdir -p "$webroot" /etc/nginx/sites-available /etc/nginx/sites-enabled
backup=""
if [ -f "$avail" ]; then
  backup=$(mktemp)
  cp -a "$avail" "$backup"
fi
restore() {
  if [ -n "$backup" ]; then
    cp -a "$backup" "$avail"
  else
    rm -f "$avail" "$enabled"
  fi
}

write_http() {
  cat > "$avail" <<'EOF'
server {
    listen 80;
    listen [::]:80;
    server_name cfso.online;

    access_log /var/log/nginx/cfso.online.access.log;
    error_log /var/log/nginx/cfso.online.error.log warn;

    location ^~ /.well-known/acme-challenge/ {
        root /var/www/html;
        default_type "text/plain";
    }

    location / {
        resolver 127.0.0.1:5353 valid=10s ipv6=off;
        set $cfso_upstream cfso-web:8080;
        proxy_pass http://$cfso_upstream;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
EOF
}

write_https() {
  cat > "$avail" <<'EOF'
server {
    listen 80;
    listen [::]:80;
    server_name cfso.online;

    access_log /var/log/nginx/cfso.online.access.log;
    error_log /var/log/nginx/cfso.online.error.log warn;

    location ^~ /.well-known/acme-challenge/ {
        root /var/www/html;
        default_type "text/plain";
    }

    location / {
        return 301 https://cfso.online$request_uri;
    }
}

server {
    listen 443 ssl;
    listen [::]:443 ssl;
    server_name cfso.online;

    ssl_certificate /etc/letsencrypt/live/cfso.online/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/cfso.online/privkey.pem;
    include /etc/letsencrypt/options-ssl-nginx.conf;
    ssl_dhparam /etc/letsencrypt/ssl-dhparams.pem;

    access_log /var/log/nginx/cfso.online.access.log;
    error_log /var/log/nginx/cfso.online.error.log warn;

    location / {
        resolver 127.0.0.1:5353 valid=10s ipv6=off;
        set $cfso_upstream cfso-web:8080;
        proxy_pass http://$cfso_upstream;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
EOF
}

write_http
ln -s "$avail" "$enabled" 2>/dev/null || true
if ! nginx -t; then
  restore
  echo "nginx -t failed. The previous cfso.online file was put back. No reload." >&2
  exit 1
fi
systemctl reload nginx

host_code=$(curl -sS -o /dev/null -w '%{http_code}' --max-redirs 0 --max-time 5 -H "Host: ${domain}" "http://127.0.0.1/healthz" || true)
if [ "$host_code" != "200" ]; then
  echo "Host ${domain} on port 80 returned ${host_code}." >&2
  exit 1
fi
echo "HTTP vhost answers 200 for ${domain}."

for extra in /etc/letsencrypt/options-ssl-nginx.conf /etc/letsencrypt/ssl-dhparams.pem; do
  if [ ! -f "$extra" ]; then
    echo "Missing ${extra}. The HTTP site is up. Install certbot's nginx SSL options, then run this again." >&2
    exit 1
  fi
done

certbot certonly --webroot -w "$webroot" -d "$domain" --cert-name "$domain" \
  --agree-tos --non-interactive --keep-until-expiring -m "$email"

write_https
if ! nginx -t; then
  restore
  nginx -t
  systemctl reload nginx
  echo "HTTPS config failed nginx -t. Restored the HTTP site and reloaded." >&2
  exit 1
fi
systemctl reload nginx

https_code=$(curl -sS -o /dev/null -w '%{http_code}' --max-redirs 0 --max-time 15 "https://${domain}/healthz" || true)
if [ "$https_code" != "200" ]; then
  echo "https://${domain}/healthz returned ${https_code}." >&2
  exit 1
fi
echo "HTTPS is on. https://${domain}/healthz returned 200."

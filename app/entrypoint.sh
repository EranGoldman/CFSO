#!/bin/sh
set -eu
cd /opt/cfso
alembic upgrade head
exec gunicorn \
  --bind 0.0.0.0:8000 \
  --workers 2 \
  --worker-tmp-dir /tmp \
  --access-logfile - \
  --error-logfile - \
  wsgi:app

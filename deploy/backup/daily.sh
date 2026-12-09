#!/bin/sh
set -eu
while true; do
  /usr/local/bin/backup.sh || echo "backup failed" >&2
  sleep 86400
done

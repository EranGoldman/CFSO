#!/bin/sh
# Online backup, then age. Refuses to write a plaintext database.
set -eu
if [ -z "${BACKUP_AGE_RECIPIENT:-}" ]; then
  echo "BACKUP_AGE_RECIPIENT is empty. Refusing to write an unencrypted backup." >&2
  exit 1
fi
stamp=$(date -u +%Y%m%dT%H%M%SZ)
tmp="/tmp/cfso-${stamp}.db"
out="/backups/cfso-${stamp}.db.age"
sqlite3 /data/cfso.db ".backup ${tmp}"
age -r "${BACKUP_AGE_RECIPIENT}" -o "${out}" "${tmp}"
rm -f "${tmp}"
echo "Wrote ${out}"

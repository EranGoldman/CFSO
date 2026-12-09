#!/bin/sh
# Decrypt one backup into /tmp and run integrity_check. Does not replace /data/cfso.db.
set -eu
identity="${1:?identity file}"
archive="${2:?age archive}"
tmp="/tmp/restore-drill.db"
rm -f "${tmp}"
age -d -i "${identity}" -o "${tmp}" "${archive}"
result=$(sqlite3 "${tmp}" "PRAGMA integrity_check;")
printf '%s\n' "${result}"
if [ "${result}" != "ok" ]; then
  rm -f "${tmp}"
  exit 1
fi
sqlite3 "${tmp}" "SELECT name FROM sqlite_master WHERE type='table' ORDER BY name;"
rm -f "${tmp}"
echo "Restore drill passed. The live database was not changed."

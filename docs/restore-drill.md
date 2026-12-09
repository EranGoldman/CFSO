# Restore drill

The live database is `/data/cfso.db` inside the `app` container (the named volume `cfso-data`). Backups are `sqlite3 .backup` snapshots, then encrypted with `age`. The backup container is Debian trixie `age` 1.2.1. Generate the key with that same binary so the recipient matches. Upstream age 1.4.0 prefers post-quantum keys, and this image cannot encrypt to those yet.

Nothing here replaces the live file. The drill checks a copy in `/tmp`, then deletes the copy.

## Make a key, once

Run this on the VPS, from the project directory. Keep the identity file outside the repo and outside the backup folder. Put only the public line (`age1...`) in `BACKUP_AGE_RECIPIENT`.

```bash
docker compose --profile backup run --rm --entrypoint age-keygen --user 10001 backup
```

`age-keygen` writes the identity to standard output and the public key to standard error when output is not a terminal. Store the identity on paper or in the break-glass envelope as well as on disk. The disk file is what the drill will read. Mode `0600`, owner uid 10001 if the backup container will read it, or root and a read-only mount the container can read.

`BACKUP_DIR` must be writable by uid 10001.

## Take a backup

```bash
docker compose --profile backup run --rm backup
```

A host cron line can call that once a day. The `backup-daily` profile is a sleep loop if you would rather keep it inside Compose.

## Drill

Pick the newest `cfso-*.db.age` in the backup directory.

```bash
docker compose --profile backup run --rm \
  --entrypoint restore-drill.sh \
  -v /absolute/path/to/identity.txt:/identity:ro \
  backup /identity /backups/cfso-YYYYMMDDTHHMMSSZ.db.age
```

You should see `ok`, then the table names, then `Restore drill passed. The live database was not changed.`

If `PRAGMA integrity_check` prints anything other than `ok`, the script exits 1. Do not copy that file over the live database.

## Put a backup back, only when you mean to

Stop the app first so nothing writes the file during the copy.

```bash
docker compose stop app
docker compose --profile backup run --rm \
  --entrypoint age \
  -v /absolute/path/to/identity.txt:/identity:ro \
  --user 10001 \
  backup -d -i /identity -o /tmp/restored.db /backups/cfso-YYYYMMDDTHHMMSSZ.db.age
```

The one-shot container's `/tmp` disappears with the container, so decrypt onto the backup volume instead, check it, then copy into the data volume with the app stopped:

```bash
docker compose --profile backup run --rm \
  --entrypoint age \
  -v /absolute/path/to/identity.txt:/identity:ro \
  --user 10001 \
  backup -d -i /identity -o /backups/restored.db /backups/cfso-YYYYMMDDTHHMMSSZ.db.age
docker compose --profile backup run --rm --entrypoint sqlite3 --user 10001 backup /backups/restored.db "PRAGMA integrity_check;"
```

Only if that prints `ok`, replace the live file from a shell that can see the volume, then start the app:

```bash
docker compose stop app
docker run --rm --entrypoint cp \
  -v cfso_cfso-data:/data \
  -v "$PWD/backups":/backups:ro \
  python:3.12-slim \
  /backups/restored.db /data/cfso.db
docker compose start app
rm -f backups/restored.db
```

The volume name is `cfso_cfso-data` when the project name is `cfso`. Check `docker volume ls` before the copy. `chown` the restored file to uid 10001 if the app cannot open it.

Run the drill after the first real backup, and again after any change to the backup scripts.

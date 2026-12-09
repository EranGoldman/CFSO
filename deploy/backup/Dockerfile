FROM python:3.12-slim

# Debian trixie ships age 1.2.1. Generate the recipient with this image's
# age-keygen so the key matches the binary. Flags: age(1) -r, -o, -d, -i
# and sqlite3 .backup from https://sqlite.org/cli.html
RUN apt-get update \
    && apt-get install -y --no-install-recommends sqlite3 age \
    && rm -rf /var/lib/apt/lists/* \
    && useradd --uid 10001 --shell /usr/sbin/nologin cfso

COPY backup.sh restore-drill.sh daily.sh /usr/local/bin/
RUN chmod 0755 /usr/local/bin/backup.sh /usr/local/bin/restore-drill.sh /usr/local/bin/daily.sh

USER cfso
ENTRYPOINT ["/usr/local/bin/backup.sh"]

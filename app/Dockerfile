FROM python:3.12-slim

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1 \
    HOME=/tmp \
    PIP_DISABLE_PIP_VERSION_CHECK=1 \
    PYTHONPATH=/opt/cfso

RUN useradd --create-home --uid 10001 --shell /usr/sbin/nologin cfso \
    && mkdir -p /data /opt/cfso \
    && chown cfso:cfso /data /opt/cfso

WORKDIR /opt/cfso
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY . .
RUN chmod 0755 entrypoint.sh && chown -R cfso:cfso /opt/cfso /data

USER cfso
EXPOSE 8000
ENTRYPOINT ["/opt/cfso/entrypoint.sh"]

"""SMTP mail. An empty SMTP_HOST keeps the message in memory for local tests."""

from __future__ import annotations

import smtplib
from email.message import EmailMessage

from cfso.config import Settings


class MemoryMailer:
    def __init__(self) -> None:
        self.outbox: list[dict[str, str]] = []

    def send(self, to: str, subject: str, body: str) -> None:
        self.outbox.append({"to": to, "subject": subject, "body": body})


class SmtpMailer:
    def __init__(self, settings: Settings) -> None:
        self.settings = settings

    def send(self, to: str, subject: str, body: str) -> None:
        message = EmailMessage()
        message["From"] = self.settings.smtp_from or self.settings.smtp_user
        message["To"] = to
        message["Subject"] = subject
        message.set_content(body)
        if self.settings.smtp_ssl:
            server = smtplib.SMTP_SSL(self.settings.smtp_host, self.settings.smtp_port, timeout=15)
        else:
            server = smtplib.SMTP(self.settings.smtp_host, self.settings.smtp_port, timeout=15)
        try:
            if self.settings.smtp_tls and not self.settings.smtp_ssl:
                server.starttls()
            if self.settings.smtp_user:
                server.login(self.settings.smtp_user, self.settings.smtp_password)
            server.send_message(message)
        finally:
            server.quit()


def build_mailer(settings: Settings):
    if settings.smtp_host:
        return SmtpMailer(settings)
    return MemoryMailer()

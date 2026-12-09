"""Environment settings. Amounts stay in Stripe. This file stores switches only."""

from __future__ import annotations

import os
from dataclasses import dataclass


def _admin_emails() -> frozenset[str]:
    raw = os.environ.get("ADMIN_EMAILS", "")
    return frozenset(part.strip() for part in raw.split(",") if part.strip())


def _sealed(name: str) -> str:
    from cfso.secrets import read_secret, reject_key_in_environment

    reject_key_in_environment()
    return read_secret(name)


def _flag(name: str, default: bool = False) -> bool:
    raw = os.environ.get(name)
    if raw is None or raw.strip() == "":
        return default
    return raw.strip().lower() in {"1", "true", "yes", "on"}


@dataclass
class Settings:
    secret_key: str
    auth_internal_token: str
    database_url: str
    public_base_url: str
    access_scope: str
    stripe_secret_key: str
    stripe_webhook_secret: str
    stripe_price_id: str
    legal_ready: bool
    smtp_host: str
    smtp_port: int
    smtp_user: str
    smtp_password: str
    smtp_from: str
    smtp_tls: bool
    smtp_ssl: bool
    catalog_path: str
    exam_bank_path: str
    contact_email: str = ""
    admin_emails: frozenset[str] = frozenset()
    max_students: int = 8
    consent_version: str = "2026-12-09-parent"

    @classmethod
    def from_env(cls) -> "Settings":
        port_raw = os.environ.get("SMTP_PORT", "587").strip() or "587"
        try:
            smtp_port = int(port_raw)
        except ValueError as exc:
            raise RuntimeError("SMTP_PORT must be a number.") from exc
        return cls(
            secret_key=os.environ.get("SECRET_KEY", ""),
            auth_internal_token=os.environ.get("AUTH_INTERNAL_TOKEN", ""),
            database_url=os.environ.get("DATABASE_URL", "sqlite:////data/cfso.db"),
            public_base_url=os.environ.get("PUBLIC_BASE_URL", "https://cfso.online").rstrip("/"),
            access_scope=os.environ.get("ACCESS_SCOPE", "per_student").strip(),
            stripe_secret_key=_sealed("STRIPE_SECRET_KEY"),
            stripe_webhook_secret=_sealed("STRIPE_WEBHOOK_SECRET"),
            stripe_price_id=os.environ.get("STRIPE_PRICE_ID", ""),
            legal_ready=_flag("LEGAL_READY", False),
            smtp_host=os.environ.get("SMTP_HOST", "").strip(),
            smtp_port=smtp_port,
            smtp_user=os.environ.get("SMTP_USER", ""),
            smtp_password=_sealed("SMTP_PASSWORD"),
            smtp_from=os.environ.get("SMTP_FROM", "").strip(),
            smtp_tls=_flag("SMTP_TLS", True),
            smtp_ssl=_flag("SMTP_SSL", False),
            catalog_path=os.environ.get("CATALOG_PATH", "").strip(),
            exam_bank_path=os.environ.get("EXAM_BANK_PATH", "").strip(),
            contact_email=os.environ.get("CONTACT_EMAIL", "").strip(),
            admin_emails=_admin_emails(),
        )

    def validate(self) -> None:
        if len(self.secret_key) < 32:
            raise RuntimeError("SECRET_KEY must be set and at least 32 characters.")
        if len(self.auth_internal_token) < 32:
            raise RuntimeError("AUTH_INTERNAL_TOKEN must be set and at least 32 characters.")
        if self.access_scope not in {"per_student", "per_family"}:
            raise RuntimeError("ACCESS_SCOPE must be per_student or per_family.")
        if not self.public_base_url.startswith(("https://", "http://")):
            raise RuntimeError("PUBLIC_BASE_URL must start with https:// or http://.")
        if self.smtp_port < 1 or self.smtp_port > 65535:
            raise RuntimeError("SMTP_PORT is out of range.")
        from cfso.security import clean_email

        cleaned: list[str] = []
        for email in self.admin_emails:
            try:
                cleaned.append(clean_email(email))
            except ValueError as exc:
                raise RuntimeError("ADMIN_EMAILS contains an address this server will not use.") from exc
        self.admin_emails = frozenset(cleaned)
        if self.contact_email:
            try:
                self.contact_email = clean_email(self.contact_email)
            except ValueError as exc:
                raise RuntimeError("CONTACT_EMAIL is not a usable email address.") from exc

    @property
    def cookie_secure(self) -> bool:
        return self.public_base_url.startswith("https://")

    @property
    def payments_configured(self) -> bool:
        return bool(self.stripe_secret_key and self.stripe_price_id and self.stripe_webhook_secret)

    def is_admin_email(self, email: str) -> bool:
        return bool(email) and email.strip().lower() in self.admin_emails

    @property
    def dev_mail_on_page(self) -> bool:
        """Show the verify link on screen only for a loopback base URL."""
        from urllib.parse import urlparse

        host = (urlparse(self.public_base_url).hostname or "").lower()
        return host in {"127.0.0.1", "localhost"}

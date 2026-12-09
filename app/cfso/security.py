"""Passwords, tokens, nicknames, and CSRF. Password hashing uses Werkzeug's default (scrypt)."""

from __future__ import annotations

import hashlib
import hmac
import re
import secrets
from datetime import datetime, timedelta, timezone

from flask import abort, request, session
from werkzeug.security import check_password_hash, generate_password_hash

TOKEN_HOURS = 48
LOGIN_WINDOW = timedelta(minutes=15)
LOGIN_LIMIT = 8
PASSWORD_MIN = 12
PASSWORD_MAX = 200


def hash_password(password: str) -> str:
    return generate_password_hash(password)


def password_ok(stored: str, password: str) -> bool:
    return check_password_hash(stored, password)


def new_token() -> str:
    return secrets.token_urlsafe(32)


def hash_token(token: str) -> str:
    return hashlib.sha256(token.encode("utf-8")).hexdigest()


def token_expiry() -> datetime:
    return datetime.now(timezone.utc) + timedelta(hours=TOKEN_HOURS)


def clean_email(value: str) -> str:
    email = (value or "").strip().lower()
    if len(email) > 320 or " " in email or email.count("@") != 1:
        raise ValueError("That email does not look usable.")
    local, domain = email.split("@")
    if not local or "." not in domain or domain.startswith(".") or domain.endswith("."):
        raise ValueError("That email does not look usable.")
    return email


def clean_password(value: str) -> str:
    password = value or ""
    if len(password) < PASSWORD_MIN or len(password) > PASSWORD_MAX:
        raise ValueError(f"Use a password of {PASSWORD_MIN} to {PASSWORD_MAX} characters.")
    return password


def clean_nickname(value: str) -> str:
    name = " ".join((value or "").split())
    if not name or len(name) > 40:
        raise ValueError("Use a nickname of 1 to 40 characters.")
    if "@" in name or "/" in name or "\\" in name:
        raise ValueError("Use a nickname, not an email address.")
    if any(ord(ch) < 32 for ch in name):
        raise ValueError("That nickname will not work.")
    return name


def ensure_csrf() -> str:
    token = session.get("csrf")
    if not token:
        token = secrets.token_urlsafe(32)
        session["csrf"] = token
    return token


def check_csrf() -> None:
    sent = request.form.get("csrf_token") or request.headers.get("X-CSRF-Token") or ""
    expected = session.get("csrf") or ""
    if not sent or not expected or not hmac.compare_digest(sent, expected):
        abort(400)


def safe_next(value: str | None) -> str:
    if not value or not value.startswith("/") or value.startswith("//") or "\\" in value:
        return "/account"
    if re.search(r"[\x00-\x1f]", value):
        return "/account"
    return value

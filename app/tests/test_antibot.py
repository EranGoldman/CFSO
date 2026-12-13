import logging
from datetime import datetime, timedelta, timezone

from sqlalchemy import select

from cfso.cleanup import purge_unverified
from cfso.db import Session
from cfso.models import LoginAttempt, Parent, Purchase, Student

from tests.conftest import csrf


def test_register_form_has_a_visible_to_bots_honeypot(client):
    page = client.get("/register")
    assert page.status_code == 200
    assert b'type="text" name="company_website"' in page.data
    assert b'tabindex="-1"' in page.data
    assert b'autocomplete="off"' in page.data
    assert b'aria-hidden="true"' in page.data


def test_honeypot_rejects_a_filled_registration_silently(client, caplog):
    token = csrf(client)
    with caplog.at_level(logging.WARNING):
        response = client.post(
            "/register",
            data={
                "csrf_token": token,
                "company_website": "https://spam.example",
                "email": "bot@example.com",
                "password": "correct horse battery",
                "password_again": "correct horse battery",
                "parent_consent": "yes",
            },
        )
    assert response.status_code == 200
    assert b"Check your email" in response.data
    assert b"verify-email" not in response.data
    assert client.application.extensions["mailer"].outbox == []
    db = Session()
    assert db.scalar(select(Parent).where(Parent.email == "bot@example.com")) is None
    Session.remove()
    assert "honeypot" in caplog.text.lower()


def test_honeypot_rejects_before_csrf(client):
    response = client.post("/register", data={"company_website": "spam"})
    assert response.status_code == 200
    assert b"Check your email" in response.data
    assert client.application.extensions["mailer"].outbox == []
    db = Session()
    assert db.scalars(select(Parent)).all() == []
    Session.remove()


def _make_parent(db, email: str, created_at: datetime, *, verified: bool = False) -> Parent:
    parent = Parent(
        email=email,
        password_hash="not-a-real-hash",
        email_verified_at=created_at if verified else None,
        consent_at=created_at,
        consent_version="test",
        created_at=created_at,
    )
    db.add(parent)
    db.flush()
    return parent


def test_cleanup_purges_only_abandoned_unverified_accounts(app):
    now = datetime.now(timezone.utc)
    db = Session()
    old = _make_parent(db, "old@example.com", now - timedelta(hours=72))
    _make_parent(db, "recent@example.com", now - timedelta(hours=24))
    _make_parent(db, "verified@example.com", now - timedelta(hours=72), verified=True)
    paid = _make_parent(db, "paid@example.com", now - timedelta(hours=72))
    db.add(Purchase(parent_id=paid.id, scope="per_family", stripe_price_id="price_test", status="paid"))
    pending = _make_parent(db, "pending@example.com", now - timedelta(hours=72))
    db.add(Purchase(parent_id=pending.id, scope="per_family", stripe_price_id="price_test", status="pending"))
    customer = _make_parent(db, "customer@example.com", now - timedelta(hours=72))
    customer.stripe_customer_id = "cus_test"
    project = _make_parent(db, "project@example.com", now - timedelta(hours=72))
    db.add(Student(parent_id=project.id, nickname="Fox"))
    db.add(LoginAttempt(email="old@example.com", success=False))
    db.commit()
    Session.remove()

    assert purge_unverified(Session(), now=now) == 1
    Session.remove()

    db = Session()
    remaining = set(db.scalars(select(Parent.email)).all())
    assert remaining == {
        "recent@example.com",
        "verified@example.com",
        "paid@example.com",
        "pending@example.com",
        "customer@example.com",
        "project@example.com",
    }
    assert db.scalar(select(LoginAttempt).where(LoginAttempt.email == "old@example.com")) is None
    Session.remove()


def test_cleanup_keeps_the_48_hour_boundary(app):
    now = datetime.now(timezone.utc)
    db = Session()
    _make_parent(db, "edge@example.com", now - timedelta(hours=48))
    db.commit()
    Session.remove()

    assert purge_unverified(Session(), now=now) == 0
    db = Session()
    assert db.scalar(select(Parent.email).where(Parent.email == "edge@example.com")) is not None
    Session.remove()

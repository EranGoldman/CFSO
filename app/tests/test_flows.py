import json

import stripe
from sqlalchemy import select

from cfso.db import Session
from cfso.models import Parent, Purchase, Student
from cfso.web import CERT_STATEMENT

from tests.conftest import csrf, register_and_login


def test_refuses_short_secret(database_url):
    import pytest
    from cfso import create_app

    with pytest.raises(RuntimeError, match="SECRET_KEY"):
        create_app(
            {
                "secret_key": "too-short",
                "auth_internal_token": "t" * 40,
                "database_url": database_url,
            }
        )


def test_register_when_mail_fails_keeps_the_form(client):
    class Boom:
        def send(self, *_args, **_kwargs):
            raise ConnectionRefusedError("mail server refused the connection")

    client.application.extensions["mailer"] = Boom()
    token = csrf(client)
    response = client.post(
        "/register",
        data={
            "csrf_token": token,
            "email": "parent@example.com",
            "password": "correct horse battery",
            "password_again": "correct horse battery",
            "parent_consent": "yes",
        },
    )
    assert response.status_code == 503
    assert b"could not be sent" in response.data
    assert b"Internal Server Error" not in response.data
    assert Session().scalar(select(Parent).where(Parent.email == "parent@example.com")) is None


def test_register_requires_consent(client):
    token = csrf(client)
    response = client.post(
        "/register",
        data={
            "csrf_token": token,
            "email": "parent@example.com",
            "password": "correct horse battery",
            "password_again": "correct horse battery",
        },
    )
    assert response.status_code == 400
    assert b"parent or legal guardian" in response.data


def test_login_and_nickname_and_hidden_certificate(client):
    register_and_login(client)
    token = csrf(client)
    added = client.post(
        "/students",
        data={"csrf_token": token, "nickname": "Fox"},
        follow_redirects=True,
    )
    assert added.status_code == 200
    assert b"Fox" in added.data
    token = csrf(client)
    rejected = client.post("/students", data={"csrf_token": token, "nickname": "fox@home.test"})
    assert rejected.status_code == 400
    progress = client.post(
        "/progress",
        json={"lesson": "welcome-chief", "done": True, "quiz": True, "mission": True, "parent_check": True},
        headers={"X-CFSO-Request": "progress"},
    )
    assert progress.status_code == 200
    body = progress.get_json()
    assert body["points"] == 25
    assert body["rank"] == "Cadet"
    db = Session()
    from sqlalchemy import select
    from cfso.models import Certificate

    student = db.scalar(select(Student))
    cert = db.scalar(select(Certificate).where(Certificate.student_id == student.id, Certificate.kind == "cadet"))
    Session.remove()
    assert cert is not None
    page = client.get(f"/certs/{cert.id}")
    assert CERT_STATEMENT.encode() in page.data
    assert b"Fox" not in page.data
    token = csrf(client)
    client.post(
        "/students/name-flag",
        data={"csrf_token": token, "student_id": student.id, "show_name_on_cert": "yes"},
    )
    shown = client.get(f"/certs/{cert.id}")
    assert b"Fox" in shown.data


def test_paid_gate_fail_closed(client, app):
    register_and_login(client)
    token = csrf(client)
    client.post("/students", data={"csrf_token": token, "nickname": "Fox"})
    header = {"X-CFSO-Auth": app.config["SETTINGS"].auth_internal_token}
    free = client.get("/auth/check", headers={**header, "X-Original-URI": "/lessons/welcome-chief/"})
    assert free.status_code == 200
    locked = client.get("/auth/check", headers={**header, "X-Original-URI": "/lessons/backups-3-2-1/"})
    assert locked.status_code == 403
    missing = client.get("/auth/check", headers={"X-Original-URI": "/lessons/backups-3-2-1/"})
    assert missing.status_code == 401
    stranger = client.get(
        "/auth/check",
        headers={"X-CFSO-Auth": "n" * 40, "X-Original-URI": "/lessons/welcome-chief/"},
    )
    assert stranger.status_code == 401
    anonymous = app.test_client()
    still_free = anonymous.get("/auth/check", headers={**header, "X-Original-URI": "/lessons/welcome-chief/"})
    assert still_free.status_code == 200
    still_paid = anonymous.get("/auth/check", headers={**header, "X-Original-URI": "/lessons/family-shield/"})
    assert still_paid.status_code == 401


def test_checkout_webhook_and_refund(client, app, monkeypatch):
    register_and_login(client)
    token = csrf(client)
    client.post("/students", data={"csrf_token": token, "nickname": "Fox"})
    created = {}

    def fake_create(**kwargs):
        created["metadata"] = kwargs["metadata"]
        created["price"] = kwargs["line_items"][0]["price"]

        class Fake:
            id = "cs_test_1"
            url = "https://checkout.stripe.com/c/pay/cs_test_1"
            payment_status = "paid"
            payment_intent = "pi_test_1"
            metadata = kwargs["metadata"]
            client_reference_id = kwargs["client_reference_id"]

        return Fake()

    def fake_retrieve(session_id, expand=None):
        class Fake:
            id = session_id
            payment_status = "paid"
            payment_intent = "pi_test_1"
            metadata = created["metadata"]
            client_reference_id = created["metadata"]["purchase_id"]

        return Fake()

    monkeypatch.setattr(stripe.checkout.Session, "create", staticmethod(fake_create))
    monkeypatch.setattr(stripe.checkout.Session, "retrieve", staticmethod(fake_retrieve))
    token = csrf(client)
    started = client.post("/checkout/start", data={"csrf_token": token}, follow_redirects=False)
    assert started.status_code == 302
    assert started.headers["Location"] == "https://checkout.stripe.com/c/pay/cs_test_1"
    assert created["price"] == "price_test_example"
    payload = {
        "id": "evt_test_1",
        "object": "event",
        "type": "checkout.session.completed",
        "data": {"object": {"id": "cs_test_1", "object": "checkout.session"}},
    }
    raw = json.dumps(payload)
    signature = stripe.WebhookSignature.generate_signature_header(raw, "whsec_test_example")
    hook = client.post("/webhooks/stripe", data=raw, headers={"Stripe-Signature": signature, "Content-Type": "application/json"})
    assert hook.status_code == 200
    bad = client.post("/webhooks/stripe", data=raw, headers={"Stripe-Signature": "t=1,v1=nope", "Content-Type": "application/json"})
    assert bad.status_code == 400
    header = {"X-CFSO-Auth": app.config["SETTINGS"].auth_internal_token, "X-Original-URI": "/lessons/backups-3-2-1/"}
    assert client.get("/auth/check", headers=header).status_code == 200
    refund = {
        "id": "evt_refund_1",
        "object": "event",
        "type": "charge.refunded",
        "data": {"object": {"id": "ch_test_1", "object": "charge", "payment_intent": "pi_test_1"}},
    }
    raw_refund = json.dumps(refund)
    refund_sig = stripe.WebhookSignature.generate_signature_header(raw_refund, "whsec_test_example")
    refunded = client.post(
        "/webhooks/stripe",
        data=raw_refund,
        headers={"Stripe-Signature": refund_sig, "Content-Type": "application/json"},
    )
    assert refunded.status_code == 200
    assert client.get("/auth/check", headers=header).status_code == 403


def test_per_family_switch(client, app):
    app.config["SETTINGS"].access_scope = "per_family"
    register_and_login(client)
    token = csrf(client)
    client.post("/students", data={"csrf_token": token, "nickname": "Fox"})
    token = csrf(client)
    client.post("/students", data={"csrf_token": token, "nickname": "Owl"})
    db = Session()
    parent = db.query(Parent).one()
    students = db.query(Student).filter_by(parent_id=parent.id).all()
    db.add(
        Purchase(
            parent_id=parent.id,
            student_id=None,
            scope="per_family",
            stripe_price_id="price_test_example",
            status="paid",
        )
    )
    db.commit()
    second = students[1].id
    Session.remove()
    with client.session_transaction() as sess:
        sess["student_id"] = second
    header = {"X-CFSO-Auth": app.config["SETTINGS"].auth_internal_token, "X-Original-URI": "/lessons/family-shield/"}
    assert client.get("/auth/check", headers=header).status_code == 200


def test_export_and_delete(client):
    register_and_login(client)
    token = csrf(client)
    client.post("/students", data={"csrf_token": token, "nickname": "Fox"})
    exported = client.get("/export-data")
    assert exported.status_code == 200
    payload = json.loads(exported.data)
    assert payload["parent"]["email"] == "parent@example.com"
    assert "password_hash" not in json.dumps(payload)
    token = csrf(client)
    deleted = client.post("/delete-account", data={"csrf_token": token, "password": "correct horse battery"})
    assert deleted.status_code == 200
    assert client.get("/account", follow_redirects=False).status_code == 302
    assert Session().query(Parent).count() == 0
    Session.remove()


def test_exam_stays_closed(client):
    register_and_login(client)
    page = client.get("/exam")
    assert page.status_code == 200
    assert b"not open yet" in page.data


def test_legal_pages_state_the_rules(client):
    privacy = client.get("/privacy")
    terms = client.get("/terms")
    refunds = client.get("/refunds")
    assert privacy.status_code == 200
    assert terms.status_code == 200
    assert refunds.status_code == 200
    assert b"has not been supplied" not in privacy.data
    assert b"cfso_session" in privacy.data
    assert b"one-time fee" in terms.data
    assert b"EUR 35" in terms.data
    assert b"Aumint.io S.\xc3\xa0 r.l.-S" in terms.data
    assert b"14 days" in refunds.data
    assert b"certificates stay until you delete the account" in refunds.data
    assert b"dpo@aumint.io" in privacy.data
    assert b"B251668" in privacy.data
    assert b"LU33372867" in terms.data
    assert b"DigitalOcean" in privacy.data
    assert b"L-4279 Esch-sur-Alzette" in refunds.data
    assert b"cnpd.public.lu" in privacy.data
    assert b"cfso.progress.v1" in privacy.data


def test_logout_invalidates_session(client, app):
    register_and_login(client)
    token = csrf(client)
    client.post("/logout", data={"csrf_token": token})
    assert client.get("/account", follow_redirects=False).status_code == 302

import pytest
from alembic import command
from alembic.config import Config

from cfso import create_app


@pytest.fixture
def database_url(tmp_path, monkeypatch):
    url = "sqlite:///" + str(tmp_path / "cfso.db")
    monkeypatch.setenv("DATABASE_URL", url)
    cfg = Config("app/alembic.ini")
    command.upgrade(cfg, "head")
    return url


@pytest.fixture
def app(database_url):
    application = create_app(
        {
            "secret_key": "s" * 40,
            "auth_internal_token": "t" * 40,
            "database_url": database_url,
            "public_base_url": "http://127.0.0.1:5000",
            "access_scope": "per_student",
            "stripe_secret_key": "sk_test_example",
            "stripe_webhook_secret": "whsec_test_example",
            "stripe_price_id": "price_test_example",
            "legal_ready": True,
            "smtp_host": "",
        }
    )
    yield application


@pytest.fixture
def client(app):
    return app.test_client()


def csrf(client) -> str:
    with client.session_transaction() as sess:
        token = sess.get("csrf")
    if token:
        return token
    client.get("/login")
    with client.session_transaction() as sess:
        return sess["csrf"]


def register_and_login(client, email="parent@example.com"):
    token = csrf(client)
    response = client.post(
        "/register",
        data={
            "csrf_token": token,
            "email": email,
            "password": "correct horse battery",
            "password_again": "correct horse battery",
            "parent_consent": "yes",
        },
        follow_redirects=True,
    )
    assert response.status_code == 200
    mailer = client.application.extensions["mailer"]
    body = mailer.outbox[-1]["body"]
    link = [line for line in body.splitlines() if "/verify-email?token=" in line][0].strip()
    verify = client.get(link.replace("http://127.0.0.1:5000", ""))
    assert verify.status_code == 200
    token = csrf(client)
    logged = client.post(
        "/login",
        data={"csrf_token": token, "email": email, "password": "correct horse battery", "next": "/account"},
        follow_redirects=True,
    )
    assert logged.status_code == 200
    assert b"Parent desk" in logged.data

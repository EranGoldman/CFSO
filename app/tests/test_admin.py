from sqlalchemy import select

from cfso import billing, create_app
from cfso.db import Session
from cfso.models import Certificate, Parent, Purchase, Student
from tests.conftest import csrf, register_and_login


def test_admin_desk_is_closed_without_an_operator(client):
    register_and_login(client)
    closed = client.get("/admin")
    assert closed.status_code == 403
    assert b"Operator desk is closed" in closed.data
    assert b"parent@example.com" not in closed.data
    account = client.get("/account")
    assert b"Operator desk" not in account.data


def test_logged_out_admin_goes_to_login(client):
    response = client.get("/admin")
    assert response.status_code == 302
    assert response.headers["Location"].startswith("/login?next=/admin")


def test_operator_sees_nicknames_and_payments_only(client, app):
    app.config["SETTINGS"].admin_emails = frozenset({"boss@example.com"})
    register_and_login(client, "other@example.com")
    token = csrf(client)
    added = client.post(
        "/students",
        data={"csrf_token": token, "nickname": "Fox"},
        follow_redirects=True,
    )
    assert added.status_code == 200
    db = Session()
    parent = db.scalar(select(Parent).where(Parent.email == "other@example.com"))
    student = db.scalar(select(Student).where(Student.parent_id == parent.id))
    db.add(Certificate(student_id=student.id, kind="cadet"))
    db.add(
        Purchase(
            parent_id=parent.id,
            student_id=student.id,
            scope="per_student",
            stripe_checkout_session_id="cs_test_admin_desk",
            stripe_price_id="price_test_example",
            status="paid",
        )
    )
    db.commit()
    parent_id = parent.id
    Session.remove()

    hidden = client.get("/admin/parents/" + parent_id)
    assert hidden.status_code == 403
    assert b"Fox" not in hidden.data
    assert b"cs_test_admin_desk" not in hidden.data

    register_and_login(client, "boss@example.com")
    desk = client.get("/account")
    assert b"Operator desk" in desk.data
    page = client.get("/admin")
    assert page.status_code == 200
    assert b"other@example.com" in page.data
    assert b"boss@example.com" in page.data
    assert b"scrypt" not in page.data
    assert b"Stripe keys set" in page.data
    found = client.get("/admin?q=other@example")
    assert b"other@example.com" in found.data
    assert b"boss@example.com" not in found.data
    missed = client.get("/admin?q=nobody")
    assert b"No parent accounts match." in missed.data
    detail = client.get("/admin/parents/" + parent_id)
    assert detail.status_code == 200
    assert b"Fox" in detail.data
    assert b"cadet" in detail.data
    assert b"cs_test_admin_desk" in detail.data
    nasty = client.get("/admin?q=%3Cscript%3Ealert(1)")
    assert b"<script>" not in nasty.data
    assert b"price_test_example" in detail.data
    assert b"scrypt" not in detail.data
    assert client.get("/admin/parents/not-a-uuid").status_code == 404
    assert client.get("/admin/parents/00000000-0000-0000-0000-000000000000").status_code == 404


def test_admin_email_is_normalised(database_url, monkeypatch):
    monkeypatch.setenv("ADMIN_EMAILS", " Boss@Example.com ")
    application = create_app(
        {
            "secret_key": "s" * 40,
            "auth_internal_token": "t" * 40,
            "database_url": database_url,
            "public_base_url": "http://127.0.0.1:5000",
        }
    )
    assert application.config["SETTINGS"].is_admin_email("boss@example.com")


def test_bad_admin_email_refuses_to_boot(database_url):
    try:
        create_app(
            {
                "secret_key": "s" * 40,
                "auth_internal_token": "t" * 40,
                "database_url": database_url,
                "public_base_url": "http://127.0.0.1:5000",
                "admin_emails": frozenset({"not-an-email"}),
            }
        )
    except RuntimeError as exc:
        assert "ADMIN_EMAILS" in str(exc)
    else:
        raise AssertionError("a bad operator email should stop the app")


def test_non_operator_cannot_mark_a_parent_paid(client):
    register_and_login(client, "other@example.com")
    token = csrf(client)
    client.post("/students", data={"csrf_token": token, "nickname": "Fox"})
    db = Session()
    parent = db.scalar(select(Parent).where(Parent.email == "other@example.com"))
    student = db.scalar(select(Student).where(Student.parent_id == parent.id))
    parent_id, student_id = parent.id, student.id
    Session.remove()

    token = csrf(client)
    denied = client.post(
        "/admin/parents/" + parent_id + "/paid",
        data={"csrf_token": token, "student_id": student_id},
    )
    assert denied.status_code == 403
    db = Session()
    assert db.scalar(select(Purchase).where(Purchase.parent_id == parent_id)) is None
    Session.remove()


def test_operator_adds_a_credit_then_undoes_it(client, app):
    app.config["SETTINGS"].admin_emails = frozenset({"boss@example.com"})
    register_and_login(client, "other@example.com")
    token = csrf(client)
    client.post("/students", data={"csrf_token": token, "nickname": "Fox"})
    db = Session()
    parent = db.scalar(select(Parent).where(Parent.email == "other@example.com"))
    student = db.scalar(select(Student).where(Student.parent_id == parent.id))
    parent_id, student_id = parent.id, student.id
    Session.remove()

    register_and_login(client, "boss@example.com")
    token = csrf(client)
    granted = client.post(
        "/admin/parents/" + parent_id + "/paid",
        data={"csrf_token": token},
        follow_redirects=True,
    )
    assert granted.status_code == 200
    assert b"One certificate credit added" in granted.data
    db = Session()
    purchases = db.scalars(select(Purchase).where(Purchase.parent_id == parent_id)).all()
    assert len(purchases) == 1
    purchase = purchases[0]
    assert purchase.status == "paid"
    assert purchase.scope == "per_family"
    assert purchase.student_id is None
    assert purchase.stripe_price_id == "operator-manual"
    assert purchase.paid_at is not None
    assert billing.has_unlock(db, parent_id)
    assert billing.credit_summary(db, parent_id) == {"paid": 1, "used": 0, "available": 1}
    purchase_id = purchase.id
    Session.remove()

    token = csrf(client)
    again = client.post(
        "/admin/parents/" + parent_id + "/paid",
        data={"csrf_token": token},
        follow_redirects=True,
    )
    assert again.status_code == 200
    db = Session()
    assert len(db.scalars(select(Purchase).where(Purchase.parent_id == parent_id)).all()) == 2
    Session.remove()

    token = csrf(client)
    undone = client.post(
        "/admin/parents/" + parent_id + "/paid/" + purchase_id + "/undo",
        data={"csrf_token": token},
        follow_redirects=True,
    )
    assert undone.status_code == 200
    assert b"The manual credit is removed" in undone.data
    db = Session()
    assert billing.has_unlock(db, parent_id)
    assert db.get(Purchase, purchase_id).status == "revoked"
    Session.remove()


def test_admin_paid_grant_needs_csrf(client, app):
    app.config["SETTINGS"].admin_emails = frozenset({"boss@example.com"})
    register_and_login(client, "other@example.com")
    token = csrf(client)
    client.post("/students", data={"csrf_token": token, "nickname": "Fox"})
    db = Session()
    parent = db.scalar(select(Parent).where(Parent.email == "other@example.com"))
    student = db.scalar(select(Student).where(Student.parent_id == parent.id))
    parent_id, student_id = parent.id, student.id
    Session.remove()

    register_and_login(client, "boss@example.com")
    blocked = client.post(
        "/admin/parents/" + parent_id + "/paid",
        data={"student_id": student_id},
    )
    assert blocked.status_code == 400
    db = Session()
    assert db.scalar(select(Purchase).where(Purchase.parent_id == parent_id)) is None
    Session.remove()


def test_operator_credit_opens_every_nickname(client, app):
    app.config["SETTINGS"].admin_emails = frozenset({"boss@example.com"})
    register_and_login(client, "other@example.com")
    for nickname in ("Fox", "Owl"):
        token = csrf(client)
        client.post("/students", data={"csrf_token": token, "nickname": nickname})
    db = Session()
    parent = db.scalar(select(Parent).where(Parent.email == "other@example.com"))
    parent_id = parent.id
    student_ids = [
        student.id for student in db.scalars(select(Student).where(Student.parent_id == parent_id)).all()
    ]
    Session.remove()

    register_and_login(client, "boss@example.com")
    token = csrf(client)
    granted = client.post(
        "/admin/parents/" + parent_id + "/paid",
        data={"csrf_token": token},
        follow_redirects=True,
    )
    assert granted.status_code == 200
    assert b"One certificate credit added" in granted.data
    db = Session()
    purchase = db.scalar(select(Purchase).where(Purchase.parent_id == parent_id))
    assert purchase.scope == "per_family"
    assert purchase.student_id is None
    assert purchase.stripe_price_id == "operator-manual"
    assert billing.has_unlock(db, parent_id)
    assert len(student_ids) == 2
    assert billing.credit_summary(db, parent_id) == {"paid": 1, "used": 0, "available": 1}
    Session.remove()

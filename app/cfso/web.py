"""HTTP routes for the parent account, the paywall decision, and the public certificate."""

from __future__ import annotations

import hmac
import json
import uuid
from datetime import timezone
from io import BytesIO

import stripe
from flask import Blueprint, abort, current_app, jsonify, redirect, render_template, request, send_file, session
from sqlalchemy import select
from sqlalchemy.exc import IntegrityError

from cfso import admin as admin_mod
from cfso import billing as billing_mod
from cfso import exam as exam_mod
from cfso import progress as progress_mod
from cfso.db import Session
from cfso.catalog import points_for
from cfso.models import Certificate, ExamAttempt, LoginAttempt, Parent, Purchase, Student, utcnow
from cfso.security import (
    LOGIN_LIMIT,
    LOGIN_WINDOW,
    check_csrf,
    clean_email,
    clean_nickname,
    clean_password,
    ensure_csrf,
    hash_password,
    hash_token,
    new_token,
    password_ok,
    safe_next,
    token_expiry,
)

bp = Blueprint("site", __name__)

CERT_STATEMENT = "Real certificate from Aumint Academy. The course covers about 90% of the CISSP certificate material."
PRICE_STATEMENT = "EUR 35 opens the full course to your whole family and includes one certificate. Each extra certificate for another nickname is another EUR 35, issued when that nickname passes the final exam."
KIND_LABELS = {
    "cadet": "Cadet",
    "officer": "Officer",
    "chief": "Chief",
    "exam": "Exam",
}
ADMIN_NOTES = {
    "paid": "One certificate credit added. The course is open to every nickname.",
    "revoked": "The manual credit is removed. Nothing else changed.",
    "not-manual": "That payment came from Stripe, or its credit is already used, so it stays.",
}


def _db():
    return Session()


def _settings():
    return current_app.config["SETTINGS"]


def _parent() -> Parent | None:
    parent_id = session.get("parent_id")
    version = session.get("session_version")
    if not parent_id or version is None:
        return None
    parent = _db().get(Parent, parent_id)
    if parent is None or parent.session_version != version:
        session.clear()
        return None
    return parent


def _student(parent: Parent | None) -> Student | None:
    if parent is None:
        return None
    student_id = session.get("student_id")
    if not student_id:
        return None
    student = _db().get(Student, student_id)
    if student is None or student.parent_id != parent.id:
        session.pop("student_id", None)
        return None
    return student


def _require_parent() -> Parent:
    parent = _parent()
    if parent is None:
        abort(401)
    return parent


def _page_parent():
    parent = _parent()
    if parent is None:
        nxt = request.full_path if request.query_string else request.path
        return None, redirect("/login?next=" + safe_next(nxt))
    return parent, None


def _require_admin():
    parent, bounce = _page_parent()
    if bounce:
        return None, bounce
    if not _settings().is_admin_email(parent.email):
        page = render_template(
            "message.html",
            title="Operator desk is closed",
            body="This desk opens only for a parent email listed on the server.",
        )
        return None, (page, 403)
    return parent, None


def _truthy(value) -> bool:
    if isinstance(value, bool):
        return value
    return str(value).lower() in {"1", "true", "yes", "on"}


def _aware(value):
    if value is not None and value.tzinfo is None:
        return value.replace(tzinfo=timezone.utc)
    return value


def _login_locked(email: str) -> bool:
    since = utcnow() - LOGIN_WINDOW
    rows = _db().scalars(
        select(LoginAttempt).where(
            LoginAttempt.email == email,
            LoginAttempt.success.is_(False),
        )
    ).all()
    return len([row for row in rows if _aware(row.created_at) >= since]) >= LOGIN_LIMIT


def _send_verify(parent: Parent) -> str:
    token = new_token()
    parent.verify_token_hash = hash_token(token)
    parent.verify_token_expires = token_expiry()
    link = _settings().public_base_url + "/verify-email?token=" + token
    current_app.extensions["mailer"].send(
        parent.email,
        "Verify your CFSO parent account",
        "Open this link to verify your email. It expires in 48 hours.\n\n" + link + "\n",
    )
    return link


def _selected_student_or_none(parent: Parent) -> Student | None:
    return _student(parent)


@bp.app_context_processor
def _inject():
    if request.endpoint == "site.auth_check":
        return {}
    parent = _parent()
    return {
        "csrf_token": ensure_csrf(),
        "current_parent": parent,
        "current_student": _student(parent),
        "is_admin": bool(parent and _settings().is_admin_email(parent.email)),
        "cert_statement": CERT_STATEMENT,
        "price_statement": PRICE_STATEMENT,
        "contact_email": _settings().contact_email,
    }


@bp.get("/admin")
def admin_home():
    _admin, bounce = _require_admin()
    if bounce:
        return bounce
    db = _db()
    query = request.args.get("q") or ""
    rows, total = admin_mod.parent_rows(db, query)
    return render_template(
        "admin.html",
        counts=admin_mod.counts(db),
        status=admin_mod.site_status(
            _settings(),
            current_app.extensions["catalog"],
            current_app.extensions["exam_bank"],
        ),
        parents=rows,
        total=total,
        query=query.strip()[:80],
    )


def _parent_or_404(parent_id: str) -> Parent:
    try:
        uuid.UUID(parent_id)
    except ValueError:
        abort(404)
    parent = _db().get(Parent, parent_id)
    if parent is None:
        abort(404)
    return parent


@bp.get("/admin/parents/<parent_id>")
def admin_parent(parent_id: str):
    _admin, bounce = _require_admin()
    if bounce:
        return bounce
    parent = _parent_or_404(parent_id)
    return render_template(
        "admin_parent.html",
        record=admin_mod.parent_record(_db(), parent),
        note=ADMIN_NOTES.get(request.args.get("note") or "", ""),
    )


@bp.post("/admin/parents/<parent_id>/paid")
def admin_mark_paid(parent_id: str):
    _admin, bounce = _require_admin()
    if bounce:
        return bounce
    check_csrf()
    parent = _parent_or_404(parent_id)
    admin_mod.grant_credit(_db(), parent)
    return redirect("/admin/parents/" + parent.id + "?note=paid")


@bp.post("/admin/parents/<parent_id>/paid/<purchase_id>/undo")
def admin_undo_paid(parent_id: str, purchase_id: str):
    _admin, bounce = _require_admin()
    if bounce:
        return bounce
    check_csrf()
    parent = _parent_or_404(parent_id)
    purchase = _db().get(Purchase, purchase_id)
    if purchase is None or purchase.parent_id != parent.id:
        abort(404)
    note = "revoked" if admin_mod.revoke_paid(_db(), purchase) else "not-manual"
    return redirect("/admin/parents/" + parent.id + "?note=" + note)


@bp.get("/healthz")
def healthz():
    _db().execute(select(Parent).limit(1))
    return jsonify({"ok": True})


@bp.get("/register")
def register_form():
    if _parent():
        return redirect("/account")
    return render_template("register.html", error="")


@bp.post("/register")
def register_post():
    # A real parent never sees this field. Check it before CSRF because this
    # branch changes nothing; a bot that fills it gets the same page as a
    # successful signup, but no account is created and no email is sent.
    if any(request.form.getlist("company_website")):
        current_app.logger.warning("Registration blocked: honeypot field was filled")
        return render_template("check_email.html", dev_link="")
    check_csrf()
    form_error = ""
    try:
        email = clean_email(request.form.get("email", ""))
        password = clean_password(request.form.get("password", ""))
        if password != request.form.get("password_again", ""):
            raise ValueError("The two passwords do not match.")
        if request.form.get("parent_consent") != "yes":
            raise ValueError("Tick the box to say you are the parent or legal guardian.")
    except ValueError as exc:
        form_error = str(exc)
        return render_template("register.html", error=form_error), 400
    db = _db()
    existing = db.scalar(select(Parent).where(Parent.email == email))
    dev_link = ""
    try:
        if existing is None:
            parent = Parent(
                email=email,
                password_hash=hash_password(password),
                consent_at=utcnow(),
                consent_version=_settings().consent_version,
            )
            db.add(parent)
            db.flush()
            link = _send_verify(parent)
            db.commit()
            if _settings().dev_mail_on_page:
                dev_link = link
        elif existing.email_verified_at is None:
            link = _send_verify(existing)
            db.commit()
            if _settings().dev_mail_on_page:
                dev_link = link
    except Exception:
        # ponytail: one sentence for every send failure, then roll back.
        # Ceiling: a database error during register shows the same sentence.
        # Upgrade path: catch OSError only, once this sentence is what the live page shows.
        try:
            db.rollback()
        except Exception:
            pass
        return render_template(
            "register.html",
            error="The verification email could not be sent, so the account was not created. Try again in a little while.",
        ), 503
    return render_template("check_email.html", dev_link=dev_link)


@bp.get("/verify-email")
def verify_email():
    token = request.args.get("token") or ""
    if not token:
        return render_template("message.html", title="Verify email", body="That link is missing a token."), 400
    db = _db()
    parent = db.scalar(select(Parent).where(Parent.verify_token_hash == hash_token(token)))
    now = utcnow()
    expires = _aware(parent.verify_token_expires) if parent else None
    if parent is None or expires is None or expires < now:
        return render_template("message.html", title="Verify email", body="That link has expired. Register again to get a new one."), 400
    parent.email_verified_at = now
    parent.verify_token_hash = None
    parent.verify_token_expires = None
    db.commit()
    return render_template("message.html", title="Email verified", body="Your email is verified. You can log in.")


@bp.get("/login")
def login_form():
    # A parent who is already signed in never sees a second login form.
    # The static pages link here even when the session is alive, so this
    # redirect is what keeps "Parent log in" from looking like a logout.
    parent = _parent()
    if parent is not None:
        return redirect(safe_next(request.args.get("next")))
    return render_template("login.html", error="", next_url=safe_next(request.args.get("next")))


@bp.post("/login")
def login_post():
    check_csrf()
    next_url = safe_next(request.form.get("next"))
    try:
        email = clean_email(request.form.get("email", ""))
    except ValueError:
        return render_template("login.html", error="Those details do not match.", next_url=next_url), 400
    password = request.form.get("password") or ""
    db = _db()
    if _login_locked(email):
        return render_template("login.html", error="Too many tries. Wait 15 minutes.", next_url=next_url), 429
    parent = db.scalar(select(Parent).where(Parent.email == email))
    if parent is None or not password_ok(parent.password_hash, password):
        db.add(LoginAttempt(email=email, success=False))
        db.commit()
        return render_template("login.html", error="Those details do not match.", next_url=next_url), 400
    if parent.email_verified_at is None:
        return render_template("login.html", error="Verify your email first. Check the message we sent.", next_url=next_url), 400
    db.add(LoginAttempt(email=email, success=True))
    old = session.get("csrf")
    session.clear()
    session["parent_id"] = parent.id
    session["session_version"] = parent.session_version
    session["csrf"] = old or ensure_csrf()
    session.permanent = True
    db.commit()
    return redirect(next_url)


@bp.post("/logout")
def logout():
    check_csrf()
    parent = _parent()
    if parent is not None:
        parent.session_version += 1
        _db().commit()
    session.clear()
    return redirect("/")


@bp.get("/account")
def account():
    parent, bounce = _page_parent()
    if bounce:
        return bounce
    student = _student(parent)
    db = _db()
    _settle_certificates(db, parent)
    unlocked = billing_mod.has_unlock(db, parent.id)
    credits = billing_mod.credit_summary(db, parent.id)
    students = db.scalars(
        select(Student).where(Student.parent_id == parent.id).order_by(Student.created_at)
    ).all()
    certs = []
    if student is not None:
        certs = db.scalars(select(Certificate).where(Certificate.student_id == student.id)).all()
    settings = _settings()
    return render_template(
        "account.html",
        unlocked=unlocked,
        credits=credits,
        certs=certs,
        students=students,
        kind_labels=KIND_LABELS,
        payments_configured=settings.payments_configured,
        legal_ready=settings.legal_ready,
        need_paid=request.args.get("need") == "paid",
    )


@bp.get("/students")
def students_form():
    parent, bounce = _page_parent()
    if bounce:
        return bounce
    students = _db().scalars(select(Student).where(Student.parent_id == parent.id).order_by(Student.created_at)).all()
    return render_template("students.html", students=students, error="")


@bp.post("/students")
def students_add():
    check_csrf()
    parent, bounce = _page_parent()
    if bounce:
        return bounce
    db = _db()
    students = db.scalars(select(Student).where(Student.parent_id == parent.id)).all()
    try:
        nickname = clean_nickname(request.form.get("nickname", ""))
    except ValueError as exc:
        return render_template("students.html", students=students, error=str(exc)), 400
    if len(students) >= _settings().max_students:
        return render_template("students.html", students=students, error="This account already has the maximum number of nicknames."), 400
    student = Student(
        parent_id=parent.id,
        nickname=nickname,
        show_name_on_cert=request.form.get("show_name_on_cert") == "yes",
    )
    db.add(student)
    try:
        db.commit()
    except IntegrityError:
        db.rollback()
        students = db.scalars(select(Student).where(Student.parent_id == parent.id)).all()
        return render_template("students.html", students=students, error="That nickname is already on this account."), 400
    session["student_id"] = student.id
    return redirect("/students")


@bp.post("/students/select")
def students_select():
    check_csrf()
    parent, bounce = _page_parent()
    if bounce:
        return bounce
    student = _db().get(Student, request.form.get("student_id") or "")
    if student is None or student.parent_id != parent.id:
        abort(404)
    session["student_id"] = student.id
    # A paper drawn for the old nickname must not be answered for the new one.
    session.pop("exam_ids", None)
    if request.headers.get("X-CFSO-Request") == "select":
        return jsonify({"ok": True, "student": student.nickname})
    return redirect("/account")


@bp.get("/session")
def session_state():
    """Who is signed in, for the static pages.

    The Jekyll pages cannot see the Flask session while they are built, so
    assets/js/session-nav.js asks this route after load. It returns the
    selected nickname and the nickname list, plus the form token the picker
    needs. A logged-out visitor gets one small JSON object and nothing else.
    """
    parent = _parent()
    if parent is None:
        return jsonify({"logged_in": False})
    student = _student(parent)
    students = _db().scalars(
        select(Student).where(Student.parent_id == parent.id).order_by(Student.created_at)
    ).all()
    return jsonify(
        {
            "logged_in": True,
            "student": student.nickname if student else None,
            "student_id": student.id if student else None,
            "students": [{"id": row.id, "nickname": row.nickname} for row in students],
            "csrf": ensure_csrf(),
            "account_url": "/account",
        }
    )


@bp.post("/students/name-flag")
def students_name_flag():
    check_csrf()
    parent, bounce = _page_parent()
    if bounce:
        return bounce
    student = _db().get(Student, request.form.get("student_id") or "")
    if student is None or student.parent_id != parent.id:
        abort(404)
    student.show_name_on_cert = request.form.get("show_name_on_cert") == "yes"
    _db().commit()
    return redirect("/students")


@bp.post("/checkout/start")
def checkout_start():
    check_csrf()
    parent, bounce = _page_parent()
    if bounce:
        return bounce
    try:
        url = billing_mod.create_checkout(_db(), _settings(), parent)
    except billing_mod.BillingError as exc:
        return render_template("message.html", title="Checkout", body=str(exc)), 400
    return redirect(url)


@bp.get("/checkout/success")
def checkout_success():
    parent, bounce = _page_parent()
    if bounce:
        return bounce
    session_id = request.args.get("session_id") or ""
    status = billing_mod.fulfill_session(_db(), _settings(), session_id)
    if status == "paid":
        _settle_certificates(_db(), parent)
        body = "The payment is confirmed. The whole family course is open, and one certificate credit was added."
    elif status == "refunded":
        body = "This payment was refunded. The paid chapters close when the account has no other paid purchase."
    else:
        body = "We have not confirmed the payment yet. If you finished paying, wait a moment and open your account again."
    return render_template("message.html", title="Payment", body=body)


@bp.post("/webhooks/stripe")
def stripe_webhook():
    settings = _settings()
    payload = request.get_data()
    sig = request.headers.get("Stripe-Signature")
    if not settings.stripe_webhook_secret:
        return "", 400
    try:
        event = stripe.Webhook.construct_event(payload, sig, settings.stripe_webhook_secret)
    except (ValueError, stripe.SignatureVerificationError):
        return "", 400
    db = _db()
    try:
        fresh = billing_mod.remember_event(db, event.id)
        if not fresh:
            db.rollback()
            return "", 200
        event_type = event.type
        obj = event.data.object
        if event_type in {"checkout.session.completed", "checkout.session.async_payment_succeeded"}:
            billing_mod.fulfill_session(db, settings, obj.id, commit=False)
        elif event_type == "charge.refunded":
            intent = obj.payment_intent
            intent_id = intent if isinstance(intent, str) else getattr(intent, "id", None)
            billing_mod.mark_refunded(db, intent_id, commit=False)
        db.commit()
    except IntegrityError:
        db.rollback()
        return "", 200
    except Exception:
        db.rollback()
        current_app.logger.error("Stripe webhook failed for event type %s", getattr(event, "type", "unknown"))
        return "", 500
    return "", 200


@bp.get("/auth/check")
def auth_check():
    settings = _settings()
    sent = request.headers.get("X-CFSO-Auth") or ""
    if not sent or not hmac.compare_digest(sent, settings.auth_internal_token):
        return "", 401
    slug = _lesson_slug(request.headers.get("X-Original-URI") or "")
    catalog = current_app.extensions["catalog"]
    entry = catalog.get(slug or "")
    if entry is not None and entry.get("access") == "free":
        return "", 200
    if entry is None or entry.get("access") != "paid":
        return "", 401
    parent = _parent()
    if parent is None:
        return "", 401
    if billing_mod.has_unlock(_db(), parent.id):
        return "", 200
    return "", 403


def _lesson_slug(uri: str) -> str | None:
    path = uri.split("?", 1)[0]
    parts = [part for part in path.split("/") if part]
    if len(parts) >= 2 and parts[0] == "lessons":
        return parts[1]
    return None


@bp.get("/progress")
def progress_get():
    parent = _parent()
    student = _student(parent) if parent else None
    if parent is None or student is None:
        return jsonify({"logged_in": False}), 401
    catalog = current_app.extensions["catalog"]
    states = progress_mod.lesson_state(_db(), student.id)
    lessons = {}
    for slug, row in states.items():
        entry = catalog.get(slug)
        lessons[slug] = {
            "done": row.done,
            "quiz": row.quiz,
            "mission": row.mission,
            "parent_check": row.parent_check,
            "points": points_for(entry, row.done, row.quiz, row.mission, row.parent_check) if entry else 0,
        }
    summary = progress_mod.snapshot(catalog, states)
    return jsonify({"logged_in": True, "student": student.nickname, "lessons": lessons, **summary})


@bp.post("/progress")
def progress_post():
    if request.headers.get("X-CFSO-Request") != "progress":
        abort(400)
    parent = _parent()
    student = _student(parent) if parent else None
    if parent is None or student is None:
        return jsonify({"logged_in": False}), 401
    payload = request.get_json(silent=True) or {}
    slug = str(payload.get("lesson") or "")
    catalog = current_app.extensions["catalog"]
    entry = catalog.get(slug)
    if entry is None:
        return jsonify({"error": "Unknown lesson."}), 404
    row = progress_mod.save_progress(
        _db(),
        student.id,
        slug,
        _truthy(payload.get("done")),
        _truthy(payload.get("quiz")),
        _truthy(payload.get("mission")),
        _truthy(payload.get("parent_check")),
    )
    states = progress_mod.lesson_state(_db(), student.id)
    summary = progress_mod.snapshot(catalog, states)
    progress_mod.issue_rank_certs(_db(), student.id, summary["main_points"])
    _db().commit()
    earned = points_for(entry, row.done, row.quiz, row.mission, row.parent_check)
    return jsonify({"ok": True, "points": earned, **summary})


def _has_exam_cert(db, student_id: str) -> bool:
    found = db.scalar(
        select(Certificate.id).where(Certificate.student_id == student_id, Certificate.kind == "exam")
    )
    return found is not None


def _settle_certificates(db, parent) -> None:
    """Give a certificate to a nickname that passed when a credit is free.

    A nickname that passed before the family bought another certificate gets
    the certificate as soon as the next credit is paid for.
    """
    credits = billing_mod.credit_summary(db, parent.id)
    if credits["available"] <= 0:
        db.commit()
        return
    students = db.scalars(
        select(Student).where(Student.parent_id == parent.id).order_by(Student.created_at)
    ).all()
    for student in students:
        if credits["available"] <= 0:
            break
        if _has_exam_cert(db, student.id):
            continue
        passed = db.scalar(
            select(ExamAttempt.id)
            .where(ExamAttempt.student_id == student.id, ExamAttempt.passed.is_(True))
            .limit(1)
        )
        if passed is None:
            continue
        if billing_mod.claim_certificate_credit(db, parent.id, student.id):
            progress_mod.issue_exam_cert(db, student.id)
            credits["available"] -= 1
    db.commit()


@bp.get("/exam")
def exam_form():
    parent, bounce = _page_parent()
    if bounce:
        return bounce
    student = _student(parent)
    db = _db()
    bank = current_app.extensions["exam_bank"]
    open_now = exam_mod.bank_is_open(bank)
    unlocked = billing_mod.has_unlock(db, parent.id)
    credits = billing_mod.credit_summary(db, parent.id)
    cert_held = bool(student) and _has_exam_cert(db, student.id)
    missions = exam_mod.missions_ever(db, student.id) if student else {"restore": False, "dns": False, "incident": False}
    return render_template(
        "exam.html",
        open_now=open_now,
        unlocked=unlocked,
        has_student=student is not None,
        credits=credits,
        cert_held=cert_held,
        missions=missions,
        paper=None,
        review=None,
    )


@bp.post("/exam")
def exam_post():
    check_csrf()
    parent, bounce = _page_parent()
    if bounce:
        return bounce
    student = _student(parent)
    db = _db()
    if student is None:
        return render_template("message.html", title="Exam", body="Pick a nickname before you take the exam."), 400
    if not billing_mod.has_unlock(db, parent.id):
        return render_template("message.html", title="Exam", body="The exam opens after a parent pays once for the family."), 403
    bank = current_app.extensions["exam_bank"]
    if not exam_mod.bank_is_open(bank):
        return render_template("message.html", title="Exam", body="The exam is not open yet. The question bank is still being written."), 404
    action = request.form.get("action")
    by_id = {item["id"]: item for item in bank.get("questions") or []}
    if action == "draw":
        paper = exam_mod.draw_questions(bank)
        public = [
            {"id": item["id"], "prompt": item["prompt"], "choices": item["choices"], "lesson": item.get("lesson") or ""}
            for item in paper
        ]
        session["exam_ids"] = [item["id"] for item in paper]
        missions = exam_mod.missions_ever(db, student.id)
        return render_template(
            "exam.html",
            open_now=True,
            unlocked=True,
            has_student=True,
            credits=billing_mod.credit_summary(db, parent.id),
            cert_held=_has_exam_cert(db, student.id),
            missions=missions,
            paper=public,
            review=None,
        )
    ids = session.get("exam_ids") or []
    paper = [by_id[item_id] for item_id in ids if item_id in by_id]
    if not paper:
        return redirect("/exam")
    answers = {}
    for item in paper:
        raw = request.form.get("q_" + item["id"])
        try:
            answers[item["id"]] = int(raw) if raw is not None else -1
        except ValueError:
            answers[item["id"]] = -1
    score, review = exam_mod.score_answers(paper, answers)
    missions = {
        "restore": request.form.get("mission_restore") == "yes" or exam_mod.missions_ever(db, student.id)["restore"],
        "dns": request.form.get("mission_dns") == "yes" or exam_mod.missions_ever(db, student.id)["dns"],
        "incident": request.form.get("mission_incident") == "yes" or exam_mod.missions_ever(db, student.id)["incident"],
    }
    did_pass = exam_mod.passed(score, len(paper), missions, bank)
    attempt = ExamAttempt(
        student_id=student.id,
        score=score,
        total=len(paper),
        passed=did_pass,
        mission_restore=request.form.get("mission_restore") == "yes",
        mission_dns=request.form.get("mission_dns") == "yes",
        mission_incident=request.form.get("mission_incident") == "yes",
        question_ids=",".join(item["id"] for item in paper),
    )
    db.add(attempt)
    db.flush()
    _settle_certificates(db, parent)
    certificate_issued = did_pass and _has_exam_cert(db, student.id)
    session.pop("exam_ids", None)
    return render_template(
        "exam.html",
        open_now=True,
        unlocked=True,
        has_student=True,
        credits=billing_mod.credit_summary(db, parent.id),
        cert_held=_has_exam_cert(db, student.id),
        missions=exam_mod.missions_ever(db, student.id),
        paper=None,
        review={
            "score": score,
            "total": len(paper),
            "passed": did_pass,
            "certificate_issued": certificate_issued,
            "needs_credit": did_pass and not certificate_issued,
            "items": review,
        },
    )


@bp.get("/certs/<cert_id>")
def cert_page(cert_id: str):
    cert = _db().get(Certificate, cert_id)
    if cert is None:
        abort(404)
    student = cert.student
    show_name = bool(student.show_name_on_cert)
    return render_template(
        "cert.html",
        kind_label=KIND_LABELS.get(cert.kind, cert.kind),
        nickname=student.nickname if show_name else "",
        issued=cert.issued_at.date().isoformat(),
    )


@bp.get("/privacy")
def privacy():
    return render_template("legal.html", title="Privacy", kind="privacy")


@bp.get("/terms")
def terms():
    return render_template("legal.html", title="Terms", kind="terms")


@bp.get("/refunds")
def refunds():
    return render_template("legal.html", title="Refunds", kind="refunds")


@bp.get("/export-data")
def export_data():
    parent = _parent()
    if parent is None:
        return redirect("/login?next=/export-data")
    db = _db()
    students = db.scalars(select(Student).where(Student.parent_id == parent.id)).all()
    payload = {
        "parent": {
            "id": parent.id,
            "email": parent.email,
            "created_at": parent.created_at.isoformat(),
            "email_verified_at": parent.email_verified_at.isoformat() if parent.email_verified_at else None,
            "consent_at": parent.consent_at.isoformat(),
            "consent_version": parent.consent_version,
        },
        "students": [],
    }
    for student in students:
        states = progress_mod.lesson_state(db, student.id)
        certs = db.scalars(select(Certificate).where(Certificate.student_id == student.id)).all()
        attempts = db.scalars(select(ExamAttempt).where(ExamAttempt.student_id == student.id)).all()
        payload["students"].append(
            {
                "id": student.id,
                "nickname": student.nickname,
                "show_name_on_cert": student.show_name_on_cert,
                "progress": [
                    {
                        "lesson": slug,
                        "done": row.done,
                        "quiz": row.quiz,
                        "mission": row.mission,
                        "parent_check": row.parent_check,
                    }
                    for slug, row in states.items()
                ],
                "certificates": [
                    {"id": cert.id, "kind": cert.kind, "issued_at": cert.issued_at.isoformat()} for cert in certs
                ],
                "exam_attempts": [
                    {"score": row.score, "total": row.total, "passed": row.passed, "created_at": row.created_at.isoformat()}
                    for row in attempts
                ],
            }
        )
    payload["purchases"] = [
        {
            "id": row.id,
            "status": row.status,
            "scope": row.scope,
            "student_id": row.student_id,
            "stripe_price_id": row.stripe_price_id,
            "paid_at": row.paid_at.isoformat() if row.paid_at else None,
        }
        for row in parent.purchases
    ]
    raw = json.dumps(payload, indent=2).encode("utf-8")
    return send_file(
        BytesIO(raw),
        mimetype="application/json",
        as_attachment=True,
        download_name="cfso-export.json",
    )


@bp.get("/delete-account")
def delete_form():
    parent, bounce = _page_parent()
    if bounce:
        return bounce
    return render_template("delete_account.html", error="")


@bp.post("/delete-account")
def delete_post():
    check_csrf()
    parent, bounce = _page_parent()
    if bounce:
        return bounce
    if not password_ok(parent.password_hash, request.form.get("password") or ""):
        return render_template("delete_account.html", error="That password does not match."), 400
    db = _db()
    db.delete(parent)
    db.commit()
    session.clear()
    return render_template("message.html", title="Account deleted", body="The parent account, nicknames, progress, and certificates are deleted.")


@bp.errorhandler(400)
def _bad(err):
    if request.path.startswith("/progress") or request.path == "/webhooks/stripe":
        return "", 400
    return render_template("message.html", title="That did not work", body="The form was missing a security token. Go back and try again."), 400


@bp.errorhandler(401)
def _denied(err):
    if request.path.startswith("/progress") or request.path == "/auth/check":
        return "", 401
    return redirect("/login?next=" + safe_next(request.path))


@bp.errorhandler(403)
def _forbidden(err):
    return render_template("message.html", title="Closed", body="That page stays closed until a parent pays for the selected nickname."), 403


@bp.errorhandler(404)
def _missing(err):
    return render_template("message.html", title="Not here", body="That page is not on this site."), 404

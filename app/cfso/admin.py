"""Numbers for the operator desk, plus manual paid grants. No password hashes and no card data."""

from __future__ import annotations

from sqlalchemy import func, select
from sqlalchemy.orm import Session

from cfso.exam import bank_is_open
from cfso.models import Certificate, ExamAttempt, Parent, Progress, Purchase, Student, utcnow

MANUAL_PRICE_ID = "operator-manual"


def _day(value) -> str:
    if value is None:
        return ""
    return value.strftime("%Y-%m-%d")


def _count(db: Session, model, *filters) -> int:
    stmt = select(func.count()).select_from(model)
    for item in filters:
        stmt = stmt.where(item)
    return int(db.scalar(stmt) or 0)


def counts(db: Session) -> dict:
    return {
        "parents": _count(db, Parent),
        "verified": _count(db, Parent, Parent.email_verified_at.is_not(None)),
        "students": _count(db, Student),
        "pending": _count(db, Purchase, Purchase.status == "pending"),
        "paid": _count(db, Purchase, Purchase.status == "paid"),
        "refunded": _count(db, Purchase, Purchase.status == "refunded"),
        "certificates": _count(db, Certificate),
        "exams": _count(db, ExamAttempt),
        "exam_passes": _count(db, ExamAttempt, ExamAttempt.passed.is_(True)),
    }


def site_status(settings, catalog: dict, bank: dict) -> dict:
    lessons = list(catalog.values())
    questions = bank.get("questions") or []
    return {
        "access_scope": settings.access_scope,
        "legal_ready": settings.legal_ready,
        "payments_configured": settings.payments_configured,
        "operators": len(settings.admin_emails),
        "free_lessons": sum(1 for item in lessons if item.get("access") == "free"),
        "paid_lessons": sum(1 for item in lessons if item.get("access") == "paid"),
        "exam_questions": len(questions),
        "exam_open": bank_is_open(bank),
    }


def _paid_purchases(db: Session, parent_id: str) -> list[Purchase]:
    return list(
        db.scalars(
            select(Purchase).where(Purchase.parent_id == parent_id, Purchase.status == "paid")
        ).all()
    )


def _covers(purchase: Purchase, scope: str, student_id: str | None) -> bool:
    if purchase.scope == "per_family":
        return True
    return scope == "per_student" and purchase.student_id == student_id


def mark_paid(db: Session, settings, parent: Parent, student: Student | None) -> str:
    """Grant paid access by hand. Returns paid, already, or need_nickname."""
    scope = settings.access_scope
    student_id = None
    if scope == "per_student":
        if student is None or student.parent_id != parent.id:
            return "need_nickname"
        student_id = student.id
    if any(_covers(row, scope, student_id) for row in _paid_purchases(db, parent.id)):
        return "already"
    db.add(
        Purchase(
            parent_id=parent.id,
            student_id=student_id,
            scope=scope,
            stripe_price_id=MANUAL_PRICE_ID,
            status="paid",
            paid_at=utcnow(),
        )
    )
    db.commit()
    return "paid"


def revoke_paid(db: Session, purchase: Purchase | None) -> bool:
    """Undo only a manual grant, never a Stripe payment."""
    if purchase is None or purchase.status != "paid" or purchase.stripe_price_id != MANUAL_PRICE_ID:
        return False
    purchase.status = "revoked"
    purchase.paid_at = None
    db.commit()
    return True


def parent_rows(db: Session, needle: str, limit: int = 50) -> tuple[list[dict], int]:
    parents = db.scalars(select(Parent).order_by(Parent.created_at.desc(), Parent.email)).all()
    needle = needle.strip().lower()[:80]
    if needle:
        parents = [parent for parent in parents if needle in parent.email]
    total = len(parents)
    parents = parents[:limit]
    if not parents:
        return [], total
    ids = [parent.id for parent in parents]
    student_counts = dict(
        db.execute(
            select(Student.parent_id, func.count())
            .where(Student.parent_id.in_(ids))
            .group_by(Student.parent_id)
        ).all()
    )
    paid_counts = dict(
        db.execute(
            select(Purchase.parent_id, func.count())
            .where(Purchase.parent_id.in_(ids), Purchase.status == "paid")
            .group_by(Purchase.parent_id)
        ).all()
    )
    rows = [
        {
            "id": parent.id,
            "email": parent.email,
            "verified": parent.email_verified_at is not None,
            "created_on": _day(parent.created_at),
            "students": int(student_counts.get(parent.id, 0)),
            "paid": int(paid_counts.get(parent.id, 0)),
        }
        for parent in parents
    ]
    return rows, total


def parent_record(db: Session, parent: Parent, settings) -> dict:
    students = db.scalars(
        select(Student).where(Student.parent_id == parent.id).order_by(Student.created_at, Student.nickname)
    ).all()
    purchases = db.scalars(
        select(Purchase).where(Purchase.parent_id == parent.id).order_by(Purchase.created_at.desc())
    ).all()
    nicknames = {student.id: student.nickname for student in students}
    scope = settings.access_scope
    paid = [purchase for purchase in purchases if purchase.status == "paid"]
    family_paid = any(purchase.scope == "per_family" for purchase in paid)
    student_rows = []
    for student in students:
        done = _count(db, Progress, Progress.student_id == student.id, Progress.done.is_(True))
        certs = db.scalars(select(Certificate.kind).where(Certificate.student_id == student.id)).all()
        attempt = db.scalar(
            select(ExamAttempt)
            .where(ExamAttempt.student_id == student.id)
            .order_by(ExamAttempt.created_at.desc())
        )
        student_rows.append(
            {
                "id": student.id,
                "nickname": student.nickname,
                "public_name": student.show_name_on_cert,
                "lessons_done": done,
                "certificates": sorted(certs),
                "exam": f"{attempt.score}/{attempt.total}" if attempt else "",
                "exam_passed": bool(attempt and attempt.passed),
                "paid": any(_covers(purchase, scope, student.id) for purchase in paid),
            }
        )
    purchase_rows = [
        {
            "id": purchase.id,
            "status": purchase.status,
            "scope": purchase.scope,
            "price_id": purchase.stripe_price_id,
            "session_id": purchase.stripe_checkout_session_id or "",
            "nickname": nicknames.get(purchase.student_id, "") if purchase.student_id else "",
            "paid_on": _day(purchase.paid_at),
            "manual": purchase.stripe_price_id == MANUAL_PRICE_ID,
            "can_revoke": purchase.status == "paid" and purchase.stripe_price_id == MANUAL_PRICE_ID,
        }
        for purchase in purchases
    ]
    return {
        "id": parent.id,
        "email": parent.email,
        "verified": parent.email_verified_at is not None,
        "created_on": _day(parent.created_at),
        "consent_version": parent.consent_version,
        "access_scope": scope,
        "family_paid": family_paid,
        "students": student_rows,
        "purchases": purchase_rows,
    }

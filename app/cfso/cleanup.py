"""Daily purge of unverified parent accounts older than 48 hours.

Run it as a one-shot command:

    python -m cfso.cleanup

The project has no in-process scheduler. Host cron calls this command once a
day, the same way the backup job is called.
"""

from __future__ import annotations

import logging
from datetime import datetime, timedelta, timezone

from sqlalchemy import delete, select
from sqlalchemy.orm import Session

from cfso import create_app
from cfso.db import Session as ScopedSession
from cfso.models import LoginAttempt, Parent, Purchase, Student, utcnow

UNVERIFIED_MAX_AGE = timedelta(hours=48)
logger = logging.getLogger("cfso.cleanup")


def _aware(value):
    """SQLite returns naive datetimes; the app stores UTC."""
    if value is not None and value.tzinfo is None:
        return value.replace(tzinfo=timezone.utc)
    return value


def _has_order(db: Session, parent_id: str) -> bool:
    """Any purchase row is an order record, whatever its status."""
    return db.scalar(select(Purchase.id).where(Purchase.parent_id == parent_id).limit(1)) is not None


def _has_project(db: Session, parent_id: str) -> bool:
    """A nickname is the parent's project. Keep it, even if the email is unverified."""
    return db.scalar(select(Student.id).where(Student.parent_id == parent_id).limit(1)) is not None


def purge_unverified(db: Session, now: datetime | None = None, commit: bool = True) -> int:
    """Delete old unverified parents with no orders and no projects.

    Returns the number of parent accounts deleted. The parent cascade removes
    students, progress, certificates, exam attempts, and purchases.
    """
    moment = _aware(now) if now is not None else utcnow()
    cutoff = moment - UNVERIFIED_MAX_AGE
    candidates = db.scalars(select(Parent).where(Parent.email_verified_at.is_(None))).all()
    purged = 0
    for parent in candidates:
        created = _aware(parent.created_at)
        if created is None or created >= cutoff:
            continue
        # Safety guard: a Stripe customer link, a payment/order, or a nickname
        # means this is not an abandoned signup. Leave it for a human.
        if parent.stripe_customer_id or _has_order(db, parent.id) or _has_project(db, parent.id):
            continue
        email = parent.email
        db.delete(parent)
        # LoginAttempt is keyed by email, not by a foreign key. Remove the history too.
        db.execute(delete(LoginAttempt).where(LoginAttempt.email == email))
        purged += 1
    if commit:
        db.commit()
    return purged


def main() -> int:
    logging.basicConfig(
        level=logging.INFO,
        format="%(asctime)s %(levelname)s %(name)s %(message)s",
    )
    app = create_app()
    with app.app_context():
        db = ScopedSession()
        try:
            purged = purge_unverified(db)
        finally:
            ScopedSession.remove()
    logger.info("Purged %d unverified parent account(s)", purged)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

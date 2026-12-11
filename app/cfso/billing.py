"""Stripe Checkout. Fulfillment follows Stripe's rule: retrieve the session, unlock only when payment_status is paid.

Every account is a family account. A paid purchase does two things:
it opens every paid chapter to the whole family, and it adds one
certificate credit. A certificate credit is used when a nickname passes
the final exam. Each extra certificate for another nickname needs one
more paid purchase.
"""

from __future__ import annotations

from datetime import datetime, timezone

import stripe
from sqlalchemy import select
from sqlalchemy.orm import Session

from cfso.config import Settings
from cfso.models import Certificate, Purchase, StripeEvent, Student


class BillingError(Exception):
    pass


def create_checkout(db: Session, settings: Settings, parent) -> str:
    if not settings.legal_ready:
        raise BillingError("The privacy, terms, and refund pages are not ready yet, so checkout stays closed.")
    if not settings.payments_configured:
        raise BillingError("Payments are not switched on yet. The Stripe keys are missing.")
    if parent.email_verified_at is None:
        raise BillingError("Verify your email before you pay.")
    stripe.api_key = settings.stripe_secret_key
    purchase = Purchase(
        parent_id=parent.id,
        student_id=None,
        scope="per_family",
        stripe_price_id=settings.stripe_price_id,
        status="pending",
    )
    db.add(purchase)
    db.flush()
    # Stripe substitutes this exact token. It must not be passed through str.format.
    success_url = settings.public_base_url + "/checkout/success?session_id={CHECKOUT_SESSION_ID}"
    cancel_url = settings.public_base_url + "/account"
    metadata = {
        "purchase_id": purchase.id,
        "parent_id": parent.id,
        "scope": "per_family",
    }
    session = stripe.checkout.Session.create(
        mode="payment",
        line_items=[{"price": settings.stripe_price_id, "quantity": 1}],
        success_url=success_url,
        cancel_url=cancel_url,
        customer_email=parent.email,
        client_reference_id=purchase.id,
        metadata=metadata,
    )
    if not session.url:
        raise BillingError("Stripe did not return a checkout link.")
    purchase.stripe_checkout_session_id = session.id
    db.commit()
    return session.url


def _payment_intent_id(remote) -> str | None:
    intent = getattr(remote, "payment_intent", None)
    if intent is None:
        return None
    if isinstance(intent, str):
        return intent
    return getattr(intent, "id", None)


def _meta(remote, key: str) -> str | None:
    metadata = getattr(remote, "metadata", None)
    if not metadata:
        return None
    value = metadata.get(key) if hasattr(metadata, "get") else None
    return value or None


def fulfill_session(db: Session, settings: Settings, session_id: str, commit: bool = True) -> str:
    """Return paid, unpaid, missing, or refunded. Never unlocks on an unpaid session."""
    if not session_id or not settings.stripe_secret_key:
        return "missing"
    stripe.api_key = settings.stripe_secret_key
    remote = stripe.checkout.Session.retrieve(session_id, expand=["line_items"])
    purchase = _find_purchase(db, remote, session_id)
    if purchase is None:
        return "missing"
    if purchase.status == "refunded":
        return "refunded"
    if getattr(remote, "payment_status", None) != "paid":
        return "unpaid"
    if purchase.status == "paid":
        return "paid"
    purchase.status = "paid"
    purchase.paid_at = datetime.now(timezone.utc)
    purchase.stripe_checkout_session_id = session_id
    intent_id = _payment_intent_id(remote)
    if intent_id:
        purchase.stripe_payment_intent_id = intent_id
    if commit:
        db.commit()
    return "paid"


def _find_purchase(db: Session, remote, session_id: str) -> Purchase | None:
    purchase_id = _meta(remote, "purchase_id") or getattr(remote, "client_reference_id", None)
    if purchase_id:
        found = db.get(Purchase, purchase_id)
        if found is not None:
            return found
    return db.scalar(select(Purchase).where(Purchase.stripe_checkout_session_id == session_id))


def mark_refunded(db: Session, payment_intent_id: str | None, commit: bool = True) -> int:
    if not payment_intent_id:
        return 0
    rows = db.scalars(select(Purchase).where(Purchase.stripe_payment_intent_id == payment_intent_id)).all()
    changed = 0
    for row in rows:
        if row.status != "refunded":
            row.status = "refunded"
            changed += 1
    if changed and commit:
        db.commit()
    return changed


def remember_event(db: Session, event_id: str) -> bool:
    """False when this event id was already stored."""
    if db.get(StripeEvent, event_id) is not None:
        return False
    db.add(StripeEvent(id=event_id))
    db.flush()
    return True


def _paid_purchases(db: Session, parent_id: str) -> list[Purchase]:
    return list(
        db.scalars(
            select(Purchase)
            .where(Purchase.parent_id == parent_id, Purchase.status == "paid")
            .order_by(Purchase.created_at)
        ).all()
    )


def has_unlock(db: Session, parent_id: str) -> bool:
    """One paid purchase opens every paid chapter to the whole family."""
    return bool(_paid_purchases(db, parent_id))


def _certificate_holders(db: Session, parent_id: str) -> set[str]:
    """Students on this account who already hold the final-exam certificate."""
    return set(
        db.scalars(
            select(Certificate.student_id)
            .join(Student, Student.id == Certificate.student_id)
            .where(Student.parent_id == parent_id, Certificate.kind == "exam")
        ).all()
    )


def credit_summary(db: Session, parent_id: str) -> dict:
    """Count certificate credits. Each paid purchase adds one.

    A credit is used once a nickname passes the final exam and takes it.
    The count follows real certificates, so old per-student rows and refunds
    cannot hide a certificate that is still owed.
    """
    paid = len(_paid_purchases(db, parent_id))
    used = len(_certificate_holders(db, parent_id))
    return {
        "paid": paid,
        "used": used,
        "available": max(0, paid - used),
    }


def claim_certificate_credit(db: Session, parent_id: str, student_id: str) -> bool:
    """Use one free certificate credit for this nickname. False when none is left."""
    holders = _certificate_holders(db, parent_id)
    if student_id in holders:
        return False
    if len(_paid_purchases(db, parent_id)) <= len(holders):
        return False
    purchases = _paid_purchases(db, parent_id)
    for purchase in purchases:
        if purchase.student_id is None:
            purchase.student_id = student_id
            db.flush()
            return True
    # An old per-student row may name a student who never got a certificate.
    # Move the oldest such row so the payment record matches the certificate.
    for purchase in purchases:
        if purchase.student_id != student_id and purchase.student_id not in holders:
            purchase.student_id = student_id
            db.flush()
            return True
    db.flush()
    return True

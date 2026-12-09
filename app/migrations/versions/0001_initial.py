"""Initial parent, student, purchase, and progress tables.

Revision ID: 0001_initial
Revises:
Create Date: 2026-12-09

"""

from typing import Sequence, Union

import sqlalchemy as sa
from alembic import op

revision: str = "0001_initial"
down_revision: Union[str, Sequence[str], None] = None
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.create_table(
        "parents",
        sa.Column("id", sa.String(length=36), primary_key=True),
        sa.Column("email", sa.String(length=320), nullable=False),
        sa.Column("password_hash", sa.String(length=256), nullable=False),
        sa.Column("email_verified_at", sa.DateTime(timezone=True)),
        sa.Column("verify_token_hash", sa.String(length=64)),
        sa.Column("verify_token_expires", sa.DateTime(timezone=True)),
        sa.Column("consent_at", sa.DateTime(timezone=True), nullable=False),
        sa.Column("consent_version", sa.String(length=64), nullable=False),
        sa.Column("session_version", sa.Integer(), nullable=False),
        sa.Column("stripe_customer_id", sa.String(length=64)),
        sa.Column("created_at", sa.DateTime(timezone=True), nullable=False),
    )
    op.create_index("ix_parents_email", "parents", ["email"], unique=True)
    op.create_table(
        "students",
        sa.Column("id", sa.String(length=36), primary_key=True),
        sa.Column("parent_id", sa.String(length=36), sa.ForeignKey("parents.id", ondelete="CASCADE"), nullable=False),
        sa.Column("nickname", sa.String(length=40), nullable=False),
        sa.Column("show_name_on_cert", sa.Boolean(), nullable=False, server_default="0"),
        sa.Column("created_at", sa.DateTime(timezone=True), nullable=False),
        sa.UniqueConstraint("parent_id", "nickname", name="uq_student_nickname"),
    )
    op.create_index("ix_students_parent_id", "students", ["parent_id"])
    op.create_table(
        "purchases",
        sa.Column("id", sa.String(length=36), primary_key=True),
        sa.Column("parent_id", sa.String(length=36), sa.ForeignKey("parents.id", ondelete="CASCADE"), nullable=False),
        sa.Column("student_id", sa.String(length=36), sa.ForeignKey("students.id", ondelete="CASCADE")),
        sa.Column("scope", sa.String(length=20), nullable=False),
        sa.Column("stripe_checkout_session_id", sa.String(length=255)),
        sa.Column("stripe_payment_intent_id", sa.String(length=255)),
        sa.Column("stripe_price_id", sa.String(length=255), nullable=False),
        sa.Column("status", sa.String(length=20), nullable=False),
        sa.Column("created_at", sa.DateTime(timezone=True), nullable=False),
        sa.Column("paid_at", sa.DateTime(timezone=True)),
    )
    op.create_index("ix_purchases_parent_id", "purchases", ["parent_id"])
    op.create_index("ix_purchases_student_id", "purchases", ["student_id"])
    op.create_index("ix_purchases_payment_intent", "purchases", ["stripe_payment_intent_id"])
    op.create_index("ix_purchases_checkout_session", "purchases", ["stripe_checkout_session_id"], unique=True)
    op.create_table(
        "stripe_events",
        sa.Column("id", sa.String(length=255), primary_key=True),
        sa.Column("received_at", sa.DateTime(timezone=True), nullable=False),
    )
    op.create_table(
        "progress",
        sa.Column("id", sa.String(length=36), primary_key=True),
        sa.Column("student_id", sa.String(length=36), sa.ForeignKey("students.id", ondelete="CASCADE"), nullable=False),
        sa.Column("lesson_slug", sa.String(length=120), nullable=False),
        sa.Column("done", sa.Boolean(), nullable=False, server_default="0"),
        sa.Column("quiz", sa.Boolean(), nullable=False, server_default="0"),
        sa.Column("mission", sa.Boolean(), nullable=False, server_default="0"),
        sa.Column("parent_check", sa.Boolean(), nullable=False, server_default="0"),
        sa.Column("updated_at", sa.DateTime(timezone=True), nullable=False),
        sa.UniqueConstraint("student_id", "lesson_slug", name="uq_progress_lesson"),
    )
    op.create_index("ix_progress_student_id", "progress", ["student_id"])
    op.create_table(
        "certificates",
        sa.Column("id", sa.String(length=36), primary_key=True),
        sa.Column("student_id", sa.String(length=36), sa.ForeignKey("students.id", ondelete="CASCADE"), nullable=False),
        sa.Column("kind", sa.String(length=20), nullable=False),
        sa.Column("issued_at", sa.DateTime(timezone=True), nullable=False),
        sa.UniqueConstraint("student_id", "kind", name="uq_cert_kind"),
    )
    op.create_index("ix_certificates_student_id", "certificates", ["student_id"])
    op.create_table(
        "exam_attempts",
        sa.Column("id", sa.String(length=36), primary_key=True),
        sa.Column("student_id", sa.String(length=36), sa.ForeignKey("students.id", ondelete="CASCADE"), nullable=False),
        sa.Column("score", sa.Integer(), nullable=False),
        sa.Column("total", sa.Integer(), nullable=False),
        sa.Column("passed", sa.Boolean(), nullable=False, server_default="0"),
        sa.Column("mission_restore", sa.Boolean(), nullable=False, server_default="0"),
        sa.Column("mission_dns", sa.Boolean(), nullable=False, server_default="0"),
        sa.Column("mission_incident", sa.Boolean(), nullable=False, server_default="0"),
        sa.Column("question_ids", sa.String(length=2000), nullable=False),
        sa.Column("created_at", sa.DateTime(timezone=True), nullable=False),
    )
    op.create_index("ix_exam_attempts_student_id", "exam_attempts", ["student_id"])
    op.create_table(
        "login_attempts",
        sa.Column("id", sa.Integer(), primary_key=True, autoincrement=True),
        sa.Column("email", sa.String(length=320), nullable=False),
        sa.Column("success", sa.Boolean(), nullable=False, server_default="0"),
        sa.Column("created_at", sa.DateTime(timezone=True), nullable=False),
    )
    op.create_index("ix_login_attempts_email", "login_attempts", ["email"])


def downgrade() -> None:
    op.drop_table("login_attempts")
    op.drop_table("exam_attempts")
    op.drop_table("certificates")
    op.drop_table("progress")
    op.drop_table("stripe_events")
    op.drop_table("purchases")
    op.drop_table("students")
    op.drop_table("parents")

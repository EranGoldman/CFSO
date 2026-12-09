"""Rank points and certificates. Side-quest points do not move Officer or Chief."""

from __future__ import annotations

from sqlalchemy import select
from sqlalchemy.orm import Session

from cfso.catalog import CADET_CERT_AT, CHIEF_AT, OFFICER_AT, points_for, rank_name
from cfso.models import Certificate, Progress, new_id, utcnow


def lesson_state(db: Session, student_id: str) -> dict[str, Progress]:
    rows = db.scalars(select(Progress).where(Progress.student_id == student_id)).all()
    return {row.lesson_slug: row for row in rows}


def totals(catalog: dict, states: dict[str, Progress]) -> tuple[int, int]:
    main = 0
    stickers = 0
    for slug, row in states.items():
        entry = catalog.get(slug)
        if entry is None:
            continue
        earned = points_for(entry, row.done, row.quiz, row.mission, row.parent_check)
        if entry.get("track") == "side":
            stickers += earned
        else:
            main += earned
    return main, stickers


def save_progress(db: Session, student_id: str, slug: str, done: bool, quiz: bool, mission: bool, parent_check: bool) -> Progress:
    row = db.scalar(select(Progress).where(Progress.student_id == student_id, Progress.lesson_slug == slug))
    if row is None:
        row = Progress(student_id=student_id, lesson_slug=slug)
        db.add(row)
    row.done = done
    row.quiz = quiz
    row.mission = mission
    row.parent_check = parent_check
    row.updated_at = utcnow()
    db.flush()
    return row


def issue_rank_certs(db: Session, student_id: str, main_points: int) -> None:
    wanted = []
    if main_points >= CADET_CERT_AT:
        wanted.append("cadet")
    if main_points >= OFFICER_AT:
        wanted.append("officer")
    if main_points >= CHIEF_AT:
        wanted.append("chief")
    existing = {
        row.kind
        for row in db.scalars(select(Certificate).where(Certificate.student_id == student_id)).all()
    }
    for kind in wanted:
        if kind not in existing:
            db.add(Certificate(id=new_id(), student_id=student_id, kind=kind))


def issue_exam_cert(db: Session, student_id: str) -> Certificate:
    found = db.scalar(select(Certificate).where(Certificate.student_id == student_id, Certificate.kind == "exam"))
    if found is not None:
        return found
    cert = Certificate(id=new_id(), student_id=student_id, kind="exam")
    db.add(cert)
    db.flush()
    return cert


def snapshot(catalog: dict, states: dict[str, Progress]) -> dict:
    main, stickers = totals(catalog, states)
    return {
        "main_points": main,
        "sticker_points": stickers,
        "rank": rank_name(main),
    }

"""The exam stays closed until the bank has 80 questions. This file ships with an empty bank."""

from __future__ import annotations

import json
import random
from pathlib import Path

from sqlalchemy import select
from sqlalchemy.orm import Session

from cfso.models import ExamAttempt

PACKAGE_BANK = Path(__file__).resolve().parent / "data" / "exam_bank.json"
PAPER_SIZE = 40
MINIMUM_BANK = 80
PASS_RATIO = 0.8


def load_bank(path: str | None) -> dict:
    candidate = Path(path) if path else PACKAGE_BANK
    if not candidate.is_file():
        candidate = PACKAGE_BANK
    return json.loads(candidate.read_text(encoding="utf-8"))


def bank_is_open(bank: dict) -> bool:
    questions = bank.get("questions") or []
    minimum = int(bank.get("minimum_bank") or MINIMUM_BANK)
    return len(questions) >= minimum


def draw_questions(bank: dict, rng: random.Random | None = None) -> list[dict]:
    questions = list(bank.get("questions") or [])
    paper = int(bank.get("paper_size") or PAPER_SIZE)
    picker = rng or random.SystemRandom()
    if len(questions) < paper:
        raise RuntimeError("The exam bank is too small to draw a paper.")
    return picker.sample(questions, paper)


def score_answers(paper: list[dict], answers: dict[str, int]) -> tuple[int, list[dict]]:
    correct = 0
    review = []
    for question in paper:
        chosen = answers.get(question["id"])
        good = chosen == question["answer"]
        if good:
            correct += 1
        review.append(
            {
                "id": question["id"],
                "prompt": question["prompt"],
                "lesson": question.get("lesson") or "",
                "right": good,
            }
        )
    return correct, review


def missions_ever(db: Session, student_id: str) -> dict[str, bool]:
    rows = db.scalars(select(ExamAttempt).where(ExamAttempt.student_id == student_id)).all()
    return {
        "restore": any(row.mission_restore for row in rows),
        "dns": any(row.mission_dns for row in rows),
        "incident": any(row.mission_incident for row in rows),
    }


def passed(score: int, total: int, missions: dict[str, bool], bank: dict) -> bool:
    ratio = float(bank.get("pass_ratio") or PASS_RATIO)
    return total > 0 and (score / total) >= ratio and all(missions.values())

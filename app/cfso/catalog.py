"""Lesson catalog built from Jekyll front matter. A missing access value is paid."""

from __future__ import annotations

import json
from pathlib import Path

RANK_POINTS = {"Cadet": 10, "Officer": 15, "Chief": 20}
CADET_CERT_AT = 25
OFFICER_AT = 460
CHIEF_AT = 1085

PACKAGE_DATA = Path(__file__).resolve().parent / "data"


def parse_front_matter(text: str) -> dict[str, str]:
    if not text.startswith("---"):
        return {}
    end = text.find("\n---", 3)
    if end == -1:
        return {}
    data: dict[str, str] = {}
    for line in text[3:end].splitlines():
        stripped = line.strip()
        if not stripped or stripped.startswith("#") or ":" not in line:
            continue
        key, value = line.split(":", 1)
        data[key.strip()] = value.strip().strip('"').strip("'")
    return data


def lesson_record(slug: str, matter: dict[str, str]) -> dict:
    access = matter.get("access") or ""
    if access not in {"free", "paid"}:
        # Arc 1 is the free chapter when a file forgets the field. Anything else stays paid.
        access = "free" if str(matter.get("arc") or "") == "1" else "paid"
    track = matter.get("track") or "main"
    if str(matter.get("side_quest") or "").lower() == "true":
        track = "side"
    if track not in {"main", "side"}:
        track = "main"
    rank = matter.get("rank") or "Cadet"
    try:
        extra = int(matter.get("extra_points") or "0")
    except ValueError:
        extra = 0
    if extra == 0 and str(matter.get("restore_bonus") or "").lower() == "true":
        extra = 10
    try:
        arc = int(matter.get("arc") or "0")
    except ValueError:
        arc = 0
    return {
        "slug": slug,
        "title": matter.get("title") or slug,
        "url": f"/lessons/{slug}/",
        "access": access,
        "track": track,
        "rank": rank,
        "base_points": RANK_POINTS.get(rank, 10),
        "extra_points": extra,
        "arc": arc,
    }


def load_catalog(path: str | None) -> dict[str, dict]:
    candidates = []
    if path:
        candidates.append(Path(path))
    candidates.append(PACKAGE_DATA / "catalog.json")
    for candidate in candidates:
        if candidate.is_file():
            raw = json.loads(candidate.read_text(encoding="utf-8"))
            return {item["slug"]: item for item in raw}
    return {}


def points_for(entry: dict, done: bool, quiz: bool, mission: bool, parent_check: bool) -> int:
    total = 0
    if done:
        total += int(entry.get("base_points") or 0)
    if quiz:
        total += 5
    if mission:
        total += 5
    if parent_check:
        total += 5
    if mission:
        total += int(entry.get("extra_points") or 0)
    return total


def rank_name(main_points: int) -> str:
    if main_points >= CHIEF_AT:
        return "Chief"
    if main_points >= OFFICER_AT:
        return "Officer"
    return "Cadet"

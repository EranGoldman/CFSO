"""Guard the hand-built page layouts against silent truncation.

A lesson file is only front matter: the page a reader sees comes from
_layouts/<layout>.html. If one of those files is emptied, Jekyll still
builds the page and serves a blank body, which is how /lessons/a1-01-passport/
went missing while every test stayed green.
"""

import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LESSONS = ROOT / "_lessons"
LAYOUTS = ROOT / "_layouts"


def _front_matter(text):
    match = re.match(r"^---\n(.*?)\n---\n", text, re.S)
    return match.group(1) if match else ""


def _lesson_layouts():
    wanted = {}
    for path in sorted(LESSONS.glob("*.md")):
        text = path.read_text(encoding="utf-8")
        match = re.search(r"^layout:\s*\"?([\w-]+)\"?\s*$", _front_matter(text), re.M)
        if match:
            wanted.setdefault(match.group(1), []).append(path.name)
    return wanted


def test_every_lesson_layout_file_exists():
    missing = [
        (name, lessons)
        for name, lessons in _lesson_layouts().items()
        if not (LAYOUTS / f"{name}.html").exists()
    ]
    assert missing == []


def test_every_lesson_layout_has_a_body():
    empty = [
        (name, lessons)
        for name, lessons in _lesson_layouts().items()
        if (LAYOUTS / f"{name}.html").exists()
        and (LAYOUTS / f"{name}.html").stat().st_size == 0
    ]
    assert empty == []


def test_every_layout_starts_with_front_matter():
    """default.html is the outermost shell and has no front matter by design."""
    broken = []
    for path in sorted(LAYOUTS.glob("*.html")):
        if path.name == "default.html":
            continue
        text = path.read_text(encoding="utf-8")
        if not text.startswith("---\n") or "layout:" not in _front_matter(text):
            broken.append(path.name)
    assert broken == []


def test_lesson_layouts_render_something():
    """A layout with front matter but no markup would still serve a blank page."""
    bodyless = []
    for name in _lesson_layouts():
        text = (LAYOUTS / f"{name}.html").read_text(encoding="utf-8")
        body = text.split("---\n", 2)[-1].strip()
        if not body or "<" not in body:
            bodyless.append(name)
    assert bodyless == []

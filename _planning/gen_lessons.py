#!/usr/bin/env python3
"""Write CFSO lesson files. Run from anywhere. Does not touch appendix pages.

A lesson file that already sets access: is left alone. Arc 2 was expanded by
hand in _lessons, and a fresh run must not replace those steps with the short draft.
"""
from pathlib import Path

ROOT = Path("/home/user/Projects/CFSO/_lessons")
ROOT.mkdir(parents=True, exist_ok=True)

LESSONS = []


def add(lesson):
    LESSONS.append(lesson)


def q(text):
    return '"' + text.replace("\\", "\\\\").replace('"', '\\"') + '"'


def render(lesson):
    lines = [
        "---",
        "layout: lesson",
        f"title: {q(lesson['title'])}",
        f"description: {q(lesson['description'])}",
        f"summary: {q(lesson['summary'])}",
        "date: 2026-12-09",
        f"arc: {lesson['arc']}",
        f"number: {lesson['number']}",
        f"part: {q(lesson['part'])}",
        f"rank: {q(lesson['rank'])}",
        'time: "30 minutes"',
        f"cost: {q(lesson['cost'])}",
        f"points: {lesson['points']}",
        f"mission: {q(lesson['mission'])}",
        f"order: {lesson['order']}",
        'last_checked: "2026-12-09"',
    ]
    if lesson.get("side_quest"):
        lines.append("side_quest: true")
    if lesson.get("restore_bonus"):
        lines.append("restore_bonus: true")
    lines.append("---")
    lines.append("")
    lines.append(lesson["lead"].strip())
    lines.append("")
    lines.append('{% include goal.html text="' + lesson["goal"] + '" %}')
    lines.append("")
    lines.append('{% include analogy.html text="' + lesson["analogy"] + '" %}')
    lines.append("")
    lines.append('{% include before.html text="' + lesson["before"] + '" %}')
    lines.append("")
    lines.append('{% include parentbox.html text="' + lesson["parent"] + '" %}')
    lines.append("")
    lines.append('{% include wrong.html text="' + lesson["wrong"] + '" %}')
    lines.append("")
    lines.append(
        '{% include quiz.html question="'
        + lesson["quiz_q"]
        + '" answer="'
        + lesson["quiz_a"]
        + '" %}'
    )
    lines.append("")
    learn = '{% include learnmore.html text="' + lesson["learn"] + '"'
    for i, (path, label) in enumerate(lesson["links"], start=1):
        learn += f' path{i}="{path}" label{i}="{label}"'
    learn += " %}"
    lines.append(learn)
    lines.append("")
    lines.append(lesson["steps"].strip())
    lines.append("")
    lines.append("{% include progress.html %}")
    lines.append("")
    path = ROOT / f"{lesson['slug']}.md"
    if path.is_file() and "\naccess:" in path.read_text(encoding="utf-8"):
        return path
    path.write_text("\n".join(lines), encoding="utf-8")
    return path


# Shared parent sentence pieces stay inside each lesson's own parent text.
# Include attributes cannot contain a double quote.

PILOT = (
    "Co-pilot rule: you read and point, and a parent types secrets, approves any card, "
    "and keeps the only full set of admin keys. The break-glass envelope stays on paper with a parent."
)

ATTRS = ("goal", "analogy", "before", "parent", "wrong", "quiz_q", "quiz_a", "learn", "title", "description", "summary", "mission", "cost")


def main():
    ns = globals()
    for name in ("a1", "a2", "a3", "a4", "a5", "a6", "sq"):
        path = Path("/home/user/Projects/CFSO/_planning") / f"{name}.py"
        exec(compile(path.read_text(encoding="utf-8"), str(path), "exec"), ns)
    slugs = [lesson["slug"] for lesson in LESSONS]
    dupes = {slug for slug in slugs if slugs.count(slug) > 1}
    if dupes:
        raise SystemExit(f"duplicate slugs: {dupes}")
    for lesson in LESSONS:
        for key in ATTRS:
            if '"' in lesson[key]:
                raise SystemExit(f'double quote in {lesson["slug"]} {key}')
        for path, label in lesson["links"]:
            if '"' in path or '"' in label:
                raise SystemExit(f'double quote in link {lesson["slug"]}')
        # Hand-built interactive lessons. Do not overwrite them from the draft.
        if lesson["slug"] in ("a1-01-passport", "a1-02-passwords", "a1-03-family-vault", "a1-04-three-keys", "a1-05-second-lock", "a1-06-passkeys", "a1-07-mailbox", "a1-08-phish", "a1-09-updates", "a1-10-social", "a1-11-three-copies", "a1-12-restore", "a1-13-envelope", "a1-14-locks", "a1-15-disk-lock", "a1-16-lost-phone", "a1-17-box-lives-here", "a1-18-goodbye-gadget", "a1-19-cadet-master-checklist", "a1-20-cadet-exam"):
            continue
        render(lesson)
    print(f"wrote {len(LESSONS)} lessons")


if __name__ == "__main__":
    main()

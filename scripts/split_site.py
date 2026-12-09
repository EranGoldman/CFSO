"""Split a Jekyll build into public and paid trees.

A lesson with no access field is paid. Paid lesson HTML is removed from the
public tree, including the lesson feed and the sitemap.
"""

from __future__ import annotations

import argparse
import json
import re
import shutil
from pathlib import Path

from cfso.catalog import lesson_record, parse_front_matter


def load_lessons(lessons_dir: Path) -> list[dict]:
    records = []
    for path in sorted(lessons_dir.glob("*.md")):
        if path.name.startswith("_"):
            continue
        matter = parse_front_matter(path.read_text(encoding="utf-8"))
        if matter.get("published", "").lower() == "false":
            # Still listed in the catalog so progress has a name when it is published.
            pass
        records.append(lesson_record(path.stem, matter))
    return records


def paid_urls(records: list[dict]) -> list[str]:
    return [record["url"] for record in records if record["access"] != "free"]


def strip_blocks(xml_text: str, tag: str, paid_paths: list[str]) -> str:
    pattern = re.compile(rf"<{tag}\b.*?</{tag}>", re.DOTALL)

    def replacer(match: re.Match) -> str:
        block = match.group(0)
        for path in paid_paths:
            if path in block:
                return ""
        return block

    return pattern.sub(replacer, xml_text)


def empty_dir(path: Path) -> None:
    """Clear a directory without removing it. Docker volume mounts cannot be rmtree'd."""
    path.mkdir(parents=True, exist_ok=True)
    for child in path.iterdir():
        if child.is_dir() and not child.is_symlink():
            shutil.rmtree(child)
        else:
            child.unlink()


def split_tree(site_dir: Path, public_dir: Path, paid_dir: Path, records: list[dict]) -> None:
    empty_dir(public_dir)
    empty_dir(paid_dir)
    shutil.copytree(site_dir, public_dir, dirs_exist_ok=True)
    (paid_dir / "lessons").mkdir()
    paid_slugs = []
    for record in records:
        if record["access"] == "free":
            continue
        slug = record["slug"]
        paid_slugs.append(slug)
        source = public_dir / "lessons" / slug
        if source.exists():
            target = paid_dir / "lessons" / slug
            shutil.move(str(source), str(target))
        loose = public_dir / "lessons" / f"{slug}.html"
        if loose.exists():
            loose.unlink()
    public_slugs = {path.name for path in (public_dir / "lessons").glob("*") if path.is_dir()}
    overlap = public_slugs.intersection(paid_slugs)
    if overlap:
        raise SystemExit("Paid lessons are still in the public tree: " + ", ".join(sorted(overlap)))
    urls = paid_urls(records)
    for relative in ("feed/lessons.xml", "sitemap.xml", "feed.xml"):
        xml_path = public_dir / relative
        if not xml_path.is_file():
            continue
        tag = "entry" if xml_path.suffix == ".xml" and "feed" in relative else "url"
        if relative == "sitemap.xml":
            tag = "url"
        xml_path.write_text(strip_blocks(xml_path.read_text(encoding="utf-8"), tag, urls), encoding="utf-8")


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--lessons", type=Path, required=True)
    parser.add_argument("--site", type=Path)
    parser.add_argument("--public", type=Path)
    parser.add_argument("--paid", type=Path)
    parser.add_argument("--catalog", type=Path)
    args = parser.parse_args()
    records = load_lessons(args.lessons)
    if args.catalog:
        args.catalog.parent.mkdir(parents=True, exist_ok=True)
        args.catalog.write_text(json.dumps(records, indent=2) + "\n", encoding="utf-8")
    if args.site or args.public or args.paid:
        if not (args.site and args.public and args.paid):
            raise SystemExit("Pass --site, --public, and --paid together.")
        split_tree(args.site, args.public, args.paid, records)


if __name__ == "__main__":
    main()

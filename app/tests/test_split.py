import importlib.util
from pathlib import Path


def _splitter():
    path = Path("scripts/split_site.py")
    spec = importlib.util.spec_from_file_location("split_site", path)
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


def test_missing_access_is_paid_and_feed_is_stripped(tmp_path):
    lessons = tmp_path / "lessons"
    lessons.mkdir()
    (lessons / "open.md").write_text("---\ntitle: Open\naccess: free\nrank: Cadet\narc: 1\n---\nHello\n", encoding="utf-8")
    (lessons / "shut.md").write_text("---\ntitle: Shut\nrank: Cadet\narc: 3\n---\nSECRET LESSON\n", encoding="utf-8")
    site = tmp_path / "site"
    (site / "lessons" / "open").mkdir(parents=True)
    (site / "lessons" / "shut").mkdir(parents=True)
    (site / "lessons" / "open" / "index.html").write_text("free body", encoding="utf-8")
    (site / "lessons" / "shut" / "index.html").write_text("SECRET LESSON", encoding="utf-8")
    (site / "index.html").write_text("home", encoding="utf-8")
    (site / "feed").mkdir()
    (site / "feed" / "lessons.xml").write_text(
        "<feed>"
        "<entry><link href=\"/lessons/shut/\"/>SECRET LESSON</entry>"
        "<entry><link href=\"/lessons/open/\"/>free body</entry>"
        "</feed>",
        encoding="utf-8",
    )
    (site / "sitemap.xml").write_text(
        "<urlset><url><loc>https://cfso.online/lessons/shut/</loc></url>"
        "<url><loc>https://cfso.online/lessons/open/</loc></url></urlset>",
        encoding="utf-8",
    )
    module = _splitter()
    records = module.load_lessons(lessons)
    public = tmp_path / "public"
    paid = tmp_path / "paid"
    module.split_tree(site, public, paid, records)
    assert (public / "lessons" / "open" / "index.html").read_text(encoding="utf-8") == "free body"
    assert not (public / "lessons" / "shut").exists()
    assert (paid / "lessons" / "shut" / "index.html").read_text(encoding="utf-8") == "SECRET LESSON"
    feed = (public / "feed" / "lessons.xml").read_text(encoding="utf-8")
    assert "SECRET LESSON" not in feed
    assert "free body" in feed
    sitemap = (public / "sitemap.xml").read_text(encoding="utf-8")
    assert "/lessons/shut/" not in sitemap
    assert "/lessons/open/" in sitemap
    shut = [record for record in records if record["slug"] == "shut"][0]
    assert shut["access"] == "paid"
    (lessons / "arc1.md").write_text("---\ntitle: Arc one\narc: 1\nrank: Cadet\n---\n", encoding="utf-8")
    (lessons / "side.md").write_text("---\ntitle: Side\narc: 0\nside_quest: true\nrank: Cadet\n---\n", encoding="utf-8")
    again = module.load_lessons(lessons)
    by_slug = {record["slug"]: record for record in again}
    assert by_slug["arc1"]["access"] == "free"
    assert by_slug["side"]["track"] == "side"
    (public / "stale.html").write_text("old", encoding="utf-8")
    module.split_tree(site, public, paid, records)
    assert not (public / "stale.html").exists()
    assert (public / "index.html").read_text(encoding="utf-8") == "home"
    assert public.is_dir() and paid.is_dir()

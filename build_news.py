"""Scans news_articles/*.md and writes news_articles/manifest.json (newest first).
Run after adding or editing an article:  python build_news.py

Optional front matter at the top of each .md file:
---
title: Article title
date: 2026-10-24
---
Without it, the title comes from the first "# heading" (or filename) and the date from the file's modified time.
"""
import json, re, datetime, pathlib

src = pathlib.Path(__file__).parent / "news_articles"
items = []
for f in src.glob("*.md"):
    text = f.read_text(encoding="utf-8")
    meta, body = {}, text
    m = re.match(r"^---\s*\n(.*?)\n---\s*\n(.*)$", text, re.S)
    if m:
        for line in m.group(1).splitlines():
            if ":" in line:
                k, v = line.split(":", 1)
                meta[k.strip().lower()] = v.strip().strip("\"'")
        body = m.group(2)
    date = meta.get("date") or datetime.date.fromtimestamp(f.stat().st_mtime).isoformat()
    title = meta.get("title")
    if not title:
        h = re.search(r"^#\s+(.+)$", body, re.M)
        title = h.group(1) if h else f.stem.replace("-", " ").title()
    items.append({"file": f.name, "title": title, "date": date, "body": body.strip()})

items.sort(key=lambda i: i["date"], reverse=True)
(src / "manifest.json").write_text(json.dumps(items, indent=2), encoding="utf-8")
print(f"Wrote {len(items)} article(s) to news_articles/manifest.json")

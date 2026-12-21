"""Rebuild feed.xml from feed-items.json. Run with --check to verify only."""
import json
import sys
import xml.etree.ElementTree as ET
from datetime import datetime, timezone
from email.utils import format_datetime
from pathlib import Path

root = Path(__file__).resolve().parents[1]
manifest = json.loads((root / "feed-items.json").read_text(encoding="utf-8"))
site = "https://freezweb.github.io/maschinenmeldungen-lernen/"
date = lambda s: datetime.fromisoformat(s.replace("Z", "+00:00")).astimezone(timezone.utc)
stamp = lambda s: format_datetime(date(s), usegmt=True)
ET.register_namespace("atom", "http://www.w3.org/2005/Atom")
rss = ET.Element("rss", version="2.0")
channel = ET.SubElement(rss, "channel")
for key, value in [("title", "Anesda Nord – Produktionssoftware Lernhilfen"), ("link", site),
    ("description", "Kostenlose Lernbeispiele zu Produktionsdaten, Auftragsübergabe und Chargenwegen."),
    ("language", "de"), ("lastBuildDate", stamp(manifest["updated_utc"]))]:
    ET.SubElement(channel, key).text = value
ET.SubElement(channel, "{http://www.w3.org/2005/Atom}link",
              href=site + "feed.xml", rel="self", type="application/rss+xml")
for record in sorted(manifest["items"], key=lambda r: date(r["source_date"]), reverse=True):
    item = ET.SubElement(channel, "item")
    link = site + record["slug"] + "/"
    ET.SubElement(item, "title").text = record["title"]
    ET.SubElement(item, "link").text = link
    ET.SubElement(item, "guid", isPermaLink="true").text = link
    ET.SubElement(item, "description").text = record["description"]
    ET.SubElement(item, "pubDate").text = stamp(record["source_date"])
data = ET.tostring(rss, encoding="utf-8", xml_declaration=True) + b"\n"
if sys.argv[1:] == ["--check"]:
    assert (root / "feed.xml").read_bytes() == data, "Feed is out of date"
elif not sys.argv[1:]:
    (root / "feed.xml").write_bytes(data)
else:
    raise SystemExit("Use --check or no arguments")

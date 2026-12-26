"""Offline example: keep freshness and quality per measurement point."""
import json
import math
from pathlib import Path


def apply_event(cache, event):
    """Apply one point result. A failed read never refreshes last_good_ms."""
    name = event["point"]
    at = event["at_ms"]
    if not isinstance(name, str) or not name or type(at) is not int or at < 0:
        raise ValueError("invalid point or timestamp")
    previous = cache.get(name, {})
    if at < previous.get("observed_ms", -1):
        raise ValueError("out-of-order result")
    ok = event.get("quality") == "good"
    if ok and (type(event.get("value")) not in (int, float) or not math.isfinite(event["value"])):
        raise ValueError("good result requires a numeric value")
    if event.get("quality") not in ("good", "timeout"):
        raise ValueError("unknown quality")
    cache[name] = {
        "value": event["value"] if ok else previous.get("value"),
        "last_good_ms": at if ok else previous.get("last_good_ms"),
        "observed_ms": at,
        "quality": event["quality"],
    }


def usable(point, now_ms, max_age_ms):
    """A retained value is usable only with good quality and a fresh timestamp."""
    if max_age_ms < 0:
        raise ValueError("negative max age")
    last = point.get("last_good_ms")
    return (point.get("quality") == "good" and last is not None
            and 0 <= now_ms - last <= max_age_ms)


def main():
    events = json.loads(Path(__file__).with_name("demo.json").read_text(encoding="utf-8"))
    cache = {}
    for event in events:
        apply_event(cache, event)
    print(json.dumps({name: {**point, "usable": usable(point, 3000, 1000)}
                      for name, point in cache.items()}, indent=2))


if __name__ == "__main__":
    main()

"""Offline example using only synthetic events and temporary local files."""
import json
import tempfile
from pathlib import Path

from handoff import Handoff, Target


def main():
    event = dict(source="machine-1", event_id="event-7", order="order-10",
                 quantity=12, version=1)
    with tempfile.TemporaryDirectory() as temporary:
        root = Path(temporary)
        adapter = Handoff(root / "adapter")
        target = Target(root / "target")
        results = {"admission": adapter.admit(event),
                   "repeat": adapter.admit(event),
                   "conflict": adapter.admit(dict(event, quantity=14)),
                   "before_target": adapter.reconcile(event, target)}
        target.accept(event)
        restarted = Handoff(root / "adapter")
        results["lookup_unavailable"] = restarted.reconcile(event, target, lookup_available=False)
        results["after_restart"] = restarted.reconcile(event, target)
        results["repeat_lookup"] = restarted.reconcile(event, target)
        results["target_records"] = len(list((root / "target").glob("*.json")))
        print(json.dumps(results, indent=2))


if __name__ == "__main__":
    main()

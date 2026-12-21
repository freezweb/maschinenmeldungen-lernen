"""Synthetic local handoff model. No machine, ERP, network or database access.

An immutable intake record also contains the pending delivery intent. The
simulated target has its own idempotency contract. Local file linking provides
atomic create-if-absent on filesystems supporting hard links. This model does
not establish power-loss durability or distributed filesystem guarantees.
"""
import hashlib
import json
import os
import tempfile
from pathlib import Path


def canonical(value):
    return json.dumps(value, ensure_ascii=False, sort_keys=True,
                      separators=(",", ":"), allow_nan=False).encode("utf-8")


def digest(value):
    return hashlib.sha256(canonical(value)).hexdigest()


def put_once(path, value):
    """Publish a complete immutable record, returning the stored value."""
    path.parent.mkdir(parents=True, exist_ok=True)
    fd, temporary = tempfile.mkstemp(dir=path.parent)
    try:
        with os.fdopen(fd, "wb") as stream:
            stream.write(canonical(value))
            stream.flush()
            os.fsync(stream.fileno())
        try:
            os.link(temporary, path)
        except FileExistsError:
            pass
        return json.loads(path.read_bytes())
    finally:
        os.unlink(temporary)


def event_key(event):
    return digest([event["source"], event["event_id"]])


def validate(event):
    if set(event) != {"source", "event_id", "order", "quantity", "version"}:
        raise ValueError("unexpected or missing fields")
    for field in ("source", "event_id", "order"):
        if not isinstance(event.get(field), str) or not event[field].strip():
            raise ValueError("invalid identity or order")
    if type(event.get("quantity")) is not int or event["quantity"] <= 0:
        raise ValueError("invalid quantity")
    if type(event.get("version")) is not int or event["version"] != 1:
        raise ValueError("unsupported schema")
    return {field: event[field] for field in
            ("source", "event_id", "order", "quantity", "version")}


class Target:
    """A synthetic target with an explicit stable-key lookup contract."""
    def __init__(self, directory):
        self.directory = Path(directory)

    def lookup(self, key):
        path = self.directory / (key + ".json")
        return json.loads(path.read_bytes()) if path.exists() else None

    def accept(self, event):
        key = event_key(event)
        record = {"event": event, "reference": "SIM-" + key}
        stored = put_once(self.directory / (key + ".json"), record)
        if stored != record:
            raise ValueError("target key conflict")
        return stored


class Handoff:
    def __init__(self, directory):
        self.directory = Path(directory)

    def admit(self, event):
        event = validate(event)
        key = event_key(event)
        record = {"event": event, "delivery": "pending"}
        stored = put_once(self.directory / "intake" / (key + ".json"), record)
        if stored != record:
            return "conflict"
        return "accepted_or_duplicate"

    def reconcile(self, event, target, *, lookup_available=True):
        event = validate(event)
        key = event_key(event)
        intake = self.directory / "intake" / (key + ".json")
        if not intake.exists() or json.loads(intake.read_bytes())["event"] != event:
            return "review_intake"
        if not lookup_available:
            return "pending_unknown"
        receipt = target.lookup(key)
        if receipt is None:
            return "pending_no_target_receipt"
        if receipt["event"] != event:
            return "review_target_conflict"
        stored = put_once(self.directory / "receipts" / (key + ".json"), receipt)
        return "confirmed" if stored == receipt else "review_receipt_conflict"

"""Offline example: explicit make/ship/receive events to reference-model JSON."""
import argparse
import csv
import hashlib
import json
import re
import uuid
from datetime import datetime, timezone
from pathlib import Path

FIELDS = ("event_id", "event_type", "object_id", "organization_id", "occurred_at",
          "recorded_at", "previous_event_id", "quantity", "unit", "counterparty_id")


def timestamp(value):
    if not re.fullmatch(r"\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:Z|[+-]\d\d:\d\d)", value):
        raise ValueError("Zeitpunkt mit Sekunden und Zeitzone erforderlich")
    return datetime.fromisoformat(value.replace("Z", "+00:00")).astimezone(timezone.utc)


def iso(value):
    return value.isoformat(timespec="seconds").replace("+00:00", "Z")


def record_id(event_id):
    return str(uuid.uuid5(uuid.NAMESPACE_URL, "urn:anesda-nord:example:ir8536:" + event_id))


def load(stream):
    reader = csv.DictReader(stream, delimiter=";")
    if tuple(reader.fieldnames or ()) != FIELDS:
        raise ValueError("Unerwartete CSV-Kopfzeile")
    events = {}
    for row in reader:
        if None in row or any(v is None for v in row.values()):
            raise ValueError("Unvollständige CSV-Zeile")
        row = {k: v.strip() for k, v in row.items()}
        key, kind = row["event_id"], row["event_type"]
        if not key or key in events or kind not in ("make", "ship", "receive"):
            raise ValueError("Ereignis-ID fehlt, ist doppelt oder Ereignistyp ist ungültig")
        if not all(row[k] for k in ("object_id", "organization_id", "unit")):
            raise ValueError("Objekt, Organisation und Einheit sind erforderlich")
        if not re.fullmatch(r"[1-9]\d{0,8}", row["quantity"]):
            raise ValueError("Menge muss eine positive ganze Zahl sein")
        occurred, recorded = timestamp(row["occurred_at"]), timestamp(row["recorded_at"])
        if recorded < occurred:
            raise ValueError("Erfassung liegt vor dem Ereignis")
        events[key] = (row, occurred, recorded)
    if not events:
        raise ValueError("Keine Ereignisse")
    return events


def convert(events):
    output, visiting, successors = {}, set(), {}

    def build(key):
        if key in output:
            return output[key]
        if key not in events or key in visiting:
            raise ValueError("Vorgänger fehlt oder zyklische Referenz")
        visiting.add(key)
        row, occurred, recorded = events[key]
        kind, previous = row["event_type"], row["previous_event_id"]
        link = None
        if kind == "make":
            if previous or row["counterparty_id"]:
                raise ValueError("Make darf keinen Vorgänger oder Empfänger haben")
        else:
            if not previous or not row["counterparty_id"] or previous not in events:
                raise ValueError("Übergabe benötigt Vorgänger und Gegenorganisation")
            prev, prev_time, _ = events[previous]
            if prev["event_type"] not in (("make", "receive") if kind == "ship" else ("ship",)):
                raise ValueError("Unzulässige Ereignisfolge")
            if (any(prev[k] != row[k] for k in ("object_id", "quantity", "unit"))
                    or prev_time > occurred):
                raise ValueError("Objekt, Menge, Einheit oder Zeit passen nicht zum Vorgänger")
            expected_org = prev["organization_id"] if kind == "ship" else prev["counterparty_id"]
            if row["organization_id"] != expected_org:
                raise ValueError("Organisation passt nicht zur Übergabe")
            if kind == "receive" and row["counterparty_id"] != prev["organization_id"]:
                raise ValueError("Absender der Empfangsbestätigung passt nicht")
            if previous in successors and successors[previous] != key:
                raise ValueError("Mehrfachzuordnung benötigt eine gesonderte Mengenaufteilung")
            successors[previous] = key
            prior = build(previous)
            link = {"resourceLink": "urn:uuid:" + record_id(previous), "parameterBlock": {},
                    "resourceHash": hashlib.sha256(prior).hexdigest().upper()}
        record = {"recordId": record_id(key), "eventOccurrenceTimestamp": iso(occurred),
                  "eventRecordedTimestamp": iso(recorded), "organizationId": row["organization_id"],
                  "organizationUnitId": None, "eventType": kind}
        data = {"objectId": row["object_id"], "quantity": int(row["quantity"]), "unit": row["unit"]}
        if kind != "make":
            data["counterpartyId"] = row["counterparty_id"]
        if kind == "make":
            record.update(productId=row["object_id"], makeTypeId=None, makeDataBlock=data,
                          makeSupplementalLinks=[])
        elif kind == "ship":
            record.update(shipId=key, shipTypeId=None, shipDataBlock=data,
                          shipComponentEventLink=link, shipSupplementalLinks=[])
        else:
            record.update(receiveId=key, receiveTypeId=None, receiveDataBlock=data,
                          receiveEventLink=link, receiveSupplementalLinks=[])
        result = json.dumps(record, ensure_ascii=False, indent=2).encode("utf-8")
        output[key] = result
        visiting.remove(key)
        return result

    for key in events:
        build(key)
    return output


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("csv", type=Path)
    parser.add_argument("output", type=Path, help="Neues Ausgabeverzeichnis")
    args = parser.parse_args()
    with args.csv.open(encoding="utf-8-sig", newline="") as stream:
        records = convert(load(stream))
    args.output.mkdir(exist_ok=False)
    for key, data in records.items():
        (args.output / (record_id(key) + ".json")).write_bytes(data)
    print(f"{len(records)} lokale Datensätze geschrieben")


if __name__ == "__main__":
    main()

"""Offline-Beispiel für die Zuordnung serialisierter Bauteile zu Geräten."""
import json
import sys


def genealogy(events):
    """Verarbeitet explizit geordnete Einbau- und Austauschmeldungen."""
    if not isinstance(events, list):
        raise ValueError("Ereignisliste erwartet")
    seen, sequences, active, slots, history = {}, set(), {}, {}, []
    for event in events:
        if not isinstance(event, dict):
            raise ValueError("Ungültiges Ereignis")
        for field in ("id", "unit", "slot", "component", "kind"):
            if not isinstance(event.get(field), str) or not event[field].strip():
                raise ValueError("Fehlendes Feld: " + field)
        if type(event.get("sequence")) is not int or event["sequence"] < 1:
            raise ValueError("Ungültige Reihenfolge")
        ident = event["id"]
        if ident in seen:
            if seen[ident] != event:
                raise ValueError("Widersprüchliche Ereigniskennung")
            continue
        if event["sequence"] in sequences:
            raise ValueError("Mehrdeutige Reihenfolge")
        seen[ident] = event
        sequences.add(event["sequence"])
    for event in sorted(seen.values(), key=lambda e: e["sequence"]):
        key = (event["unit"], event["slot"])
        component = event["component"]
        kind = event["kind"]
        if kind == "install":
            if key in slots or component in active:
                raise ValueError("Einbauplatz oder Bauteil bereits belegt")
        elif kind == "replace":
            old = event.get("previous")
            if not isinstance(old, str) or not old or slots.get(key) != old:
                raise ValueError("Ausgebautes Bauteil passt nicht zum Einbauplatz")
            if component in active:
                raise ValueError("Ersatzbauteil bereits eingebaut")
            del active[old]
        else:
            raise ValueError("Unbekannte Ereignisart")
        slots[key] = component
        active[component] = key
        history.append(dict(event))
    return {
        "current": [
            {"unit": unit, "slot": slot, "component": component}
            for (unit, slot), component in sorted(slots.items())
        ],
        "history": history,
    }


if __name__ == "__main__":
    try:
        with open(sys.argv[1], encoding="utf-8") as source:
            result = genealogy(json.load(source))
        print(json.dumps(result, ensure_ascii=False, indent=2))
    except (IndexError, OSError, ValueError) as error:
        print("Prüfung fehlgeschlagen: " + str(error), file=sys.stderr)
        sys.exit(2)

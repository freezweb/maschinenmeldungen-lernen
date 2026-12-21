"""Offline-Prüfung einer fiktiven Chargenspur. Python 3, nur Standardbibliothek."""
import csv
import json
from collections import defaultdict
from pathlib import Path


def auswerten(pfad):
    bestand = defaultdict(int)
    nachfolger = defaultdict(set)
    lieferungen = defaultdict(int)
    gesehenen_zeilen = set()
    zu = ab = ausschuss = 0
    with pfad.open(encoding="utf-8", newline="") as datei:
        for zeile in csv.DictReader(datei):
            art, quelle, ziel = (zeile[k] for k in ("art", "quelle", "ziel"))
            menge = int(zeile["kg"])
            schluessel = (zeile["ereignis"], art, quelle, ziel, menge)
            if schluessel in gesehenen_zeilen:
                raise ValueError("Doppelte Ereigniszeile")
            gesehenen_zeilen.add(schluessel)
            if menge <= 0 or quelle == ziel:
                raise ValueError("Ungültige Menge oder Selbstbezug")
            if art == "zugang":
                if quelle != "extern":
                    raise ValueError("Ungültiger Zugang")
                bestand[ziel] += menge
                zu += menge
            elif art in ("transfer", "ausschuss", "lieferung"):
                if bestand[quelle] < menge:
                    raise ValueError("Abgang übersteigt Bestand")
                bestand[quelle] -= menge
                if art == "transfer":
                    bestand[ziel] += menge
                    nachfolger[quelle].add(ziel)
                elif art == "ausschuss":
                    ausschuss += menge
                else:
                    lieferungen[ziel] += menge
                    nachfolger[quelle].add(ziel)
                    ab += menge
            else:
                raise ValueError("Unbekannte Ereignisart")
    if zu != sum(bestand.values()) + ab + ausschuss:
        raise ValueError("Mengenbilanz stimmt nicht")

    def erreichbare(start):
        gesehen, offen = set(), [start]
        while offen:
            knoten = offen.pop()
            if knoten not in gesehen:
                gesehen.add(knoten)
                offen.extend(nachfolger[knoten])
        return gesehen

    rueckruf = erreichbare("R2")
    return {
        "zugang_kg": zu, "ausgeliefert_kg": ab, "ausschuss_kg": ausschuss,
        "restbestand_kg": {k: v for k, v in sorted(bestand.items()) if v},
        "r2_moeglicherweise_betroffene_lieferungen": sorted(set(lieferungen) & rueckruf),
        "r2_moeglicherweise_betroffene_restchargen": sorted(k for k in rueckruf if bestand.get(k, 0)),
    }


if __name__ == "__main__":
    ergebnis = auswerten(Path(__file__).with_name("ereignisse.csv"))
    assert ergebnis["zugang_kg"] == 140
    assert ergebnis["ausgeliefert_kg"] == 110
    assert ergebnis["ausschuss_kg"] == 6
    assert ergebnis["restbestand_kg"] == {"M": 24}
    assert ergebnis["r2_moeglicherweise_betroffene_lieferungen"] == ["L1"]
    assert ergebnis["r2_moeglicherweise_betroffene_restchargen"] == ["M"]
    print(json.dumps(ergebnis, ensure_ascii=False, indent=2))

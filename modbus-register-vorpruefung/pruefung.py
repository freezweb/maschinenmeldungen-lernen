"""Offline-Prüfung einer Modbus-Punktliste. Keine Gerätekommunikation."""
import argparse
import csv
import json
import math
import re
import struct
from pathlib import Path

FELDER = ("tag", "device", "unit", "function", "address_format", "address",
          "type", "order", "scale", "unit_label", "raw_hex", "reference", "tolerance")
TYPEN = {"u16": ("H", 1), "i16": ("h", 1), "u32": ("I", 2),
         "i32": ("i", 2), "f32": ("f", 2)}
FOLGEN = {"AB": (0, 1), "BA": (1, 0), "ABCD": (0, 1, 2, 3),
          "BADC": (1, 0, 3, 2), "CDAB": (2, 3, 0, 1), "DCBA": (3, 2, 1, 0)}


def zahl(text):
    wert = float(text)
    if not math.isfinite(wert):
        raise ValueError("Zahl muss endlich sein")
    return wert


def offset(funktion, formatname, adresse):
    """Adressnotation ausdrücklich angeben, niemals anhand der Ziffern raten."""
    if funktion not in ("03", "04") or not re.fullmatch(r"[0-9]+", adresse):
        raise ValueError("Funktion 03/04 und ganzzahlige Adresse erforderlich")
    n = int(adresse)
    if formatname == "offset0":
        result = n
    elif formatname == "reference5":
        basis = 40001 if funktion == "03" else 30001
        if not basis <= n <= basis + 9998:
            raise ValueError("Referenzadresse passt nicht zur Funktion")
        result = n - basis
    else:
        raise ValueError("Adressformat offset0 oder reference5 erforderlich")
    if not 0 <= result <= 65535:
        raise ValueError("Offset außerhalb 0..65535")
    return result


def dekodiere(raw, typ, folge):
    fmt, breite = TYPEN[typ]
    woerter = raw.split()
    if len(woerter) != breite or any(not re.fullmatch(r"[0-9a-fA-F]{4}", w) for w in woerter):
        raise ValueError("Je Register vier Hexziffern mit Leerzeichen trennen")
    if folge not in FOLGEN or len(FOLGEN[folge]) != breite * 2:
        raise ValueError("Bytefolge passt nicht zum Datentyp")
    daten = bytes.fromhex("".join(woerter))
    return struct.unpack(">" + fmt, bytes(daten[i] for i in FOLGEN[folge]))[0]


def pruefe(zeilen):
    ergebnisse, belegt, tags = [], {}, set()
    for nummer, row in enumerate(zeilen, 2):
        r = {k: (row.get(k) or "").strip() for k in FELDER}
        eintrag = {"zeile": nummer, "tag": r["tag"], "status": "offen", "hinweise": []}
        ergebnisse.append(eintrag)
        fehler = eintrag["hinweise"]
        try:
            if not all(r[k] for k in ("tag", "device", "unit", "unit_label")):
                raise ValueError("Tag, Gerät, Unit und Einheit erforderlich")
            if not re.fullmatch(r"[0-9]+", r["unit"]) or not 1 <= int(r["unit"]) <= 247:
                raise ValueError("Für dieses Beispiel Unit 1..247 verwenden")
            unit = int(r["unit"])
            if r["type"] not in TYPEN:
                raise ValueError("Unbekannter Datentyp")
            breite = TYPEN[r["type"]][1]
            start = offset(r["function"], r["address_format"], r["address"])
            if start + breite > 65536:
                raise ValueError("Registerbereich überschreitet 65535")
            if r["order"] not in FOLGEN or len(FOLGEN[r["order"]]) != breite * 2:
                raise ValueError("Bytefolge passt nicht zum Datentyp")
            scale = zahl(r["scale"])
            if scale == 0:
                raise ValueError("Skalierung darf nicht null sein")
            eintrag["offset0"] = start
            tag = (r["device"], unit, r["tag"])
            if tag in tags:
                fehler.append("Tag doppelt für Gerät und Unit")
            tags.add(tag)
            for reg in range(start, start + breite):
                key = (r["device"], unit, r["function"], reg)
                if key in belegt:
                    fehler.append(f"Register {reg} überlappt mit Zeile {belegt[key]}")
                else:
                    belegt[key] = nummer
            if not all(r[k] for k in ("raw_hex", "reference", "tolerance")):
                fehler.append("Unabhängige Referenz, Rohprobe und absolute Toleranz fehlen")
            else:
                wert = dekodiere(r["raw_hex"], r["type"], r["order"]) * scale
                ref, tol = zahl(r["reference"]), zahl(r["tolerance"])
                if not math.isfinite(wert) or tol < 0:
                    raise ValueError("Ungültiges Ergebnis oder negative Toleranz")
                eintrag["wert"] = wert
                if abs(wert - ref) > tol:
                    fehler.append("Referenzabweichung über Toleranz")
            eintrag["status"] = "pruefen" if fehler else "referenz_passt"
        except (ValueError, OverflowError) as exc:
            fehler.append(str(exc))
            eintrag["status"] = "fehler"
    return ergebnisse


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("csv", type=Path)
    args = parser.parse_args()
    with args.csv.open(encoding="utf-8-sig", newline="") as f:
        reader = csv.DictReader(f)
        if not reader.fieldnames or not set(FELDER) <= set(reader.fieldnames):
            parser.error("CSV-Spalten fehlen")
        result = pruefe(reader)
    print(json.dumps(result, ensure_ascii=False, indent=2, allow_nan=False))
    return int(not result or any(r["hinweise"] for r in result))


if __name__ == "__main__":
    raise SystemExit(main())

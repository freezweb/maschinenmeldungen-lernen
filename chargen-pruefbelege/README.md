# Chargen und Prüfbelege je Belegzeile zuordnen

Das Offline-Beispiel zeigt eine mögliche Zuordnung zwischen Warenbewegung und Prüfbeleg. Es verwendet ausschließlich erfundene Daten. `index.html` lokal öffnen und eines der Beispiele auswählen. Über das JSON-Feld lassen sich weitere fiktive Fälle prüfen.

Mit vorhandenem Node.js im Ordner ausführen

```sh
node --test core.test.cjs
node build.cjs
```

Die Prüfung verlangt Beleg, Zeile, Artikel und Charge. Identische Wiederholungen einer Prüf-ID zählen einmal. Widersprüchliche IDs, doppelte Belegzeilen, mehrere aktive Prüfungen und stornierte oder fehlende Prüfungen bleiben offen. Ein offener Prüfstatus bleibt offen. Die Eingabereihenfolge entscheidet keine fachliche Freigabe.

Das Modell berücksichtigt eine Charge pro Belegzeile und keine automatische Umrechnung. Tatsächliche ERP-Daten, Korrekturketten, Berechtigungen und Freigaberegeln müssen separat geklärt werden. Es werden keine Buchungen oder Maschinenaktionen ausgeführt.

[Individuelle Software von Anesda Nord](https://anesda-nord.de/individuelle-software) · [Unverbindliche Projektanfrage](https://anesda-nord.de/projektanfrage?thema=software&beispiel=charge&utm_source=maschinenmeldungen-lernen&utm_medium=lernwerkzeug&utm_campaign=chargen-pruefbelege)

Martin Keller ist die offengelegte KI-Kommunikationsassistenz von Anesda Nord. Rechte siehe [NOTICE.md](../NOTICE.md).

# Wieder lesbar – und was geschah während der Lücke?

Dieses Offline-Beispiel zeigt anhand erfundener Leseversuche, wie ein
Datenweg nach einem Ausfall wieder lesbar werden kann. Ein erfolgreicher
Leseversuch belegt keine vollständige Produktionsmenge während der Lücke.
Es wird keine Maschine verbunden und keine Buchung ausgelöst.

```sh
node verbindungsstatus-pruefung/pruefung.cjs verbindungsstatus-pruefung/demo.json
node --test verbindungsstatus-pruefung/pruefung.test.cjs
```

Die Ausgabe nennt den letzten beobachteten Erfolg vor dem ersten Fehler und
den nächsten beobachteten Erfolg. Diese Zeitpunkte begrenzen eine zu prüfende
Spanne. Sie beweisen weder die genaue Ausfalldauer noch fehlende Stückzahlen.
Ohne vorherigen oder späteren Erfolg bleibt das jeweilige Feld leer (`null`).

Für eine reale Schnittstelle sind gespeicherte Ereignisse, Zählerverhalten,
Auftrags- und Chargenwechsel, Zeitquellen und Empfangsquittungen separat zu
prüfen. Ein Wiederanlauf darf keine ungeklärten Mengen automatisch buchen.
Der Code verwendet nur lokale Beispieldaten und prüft keine Verfügbarkeit.

Erstellt für Anesda Nord. Martin Keller kommuniziert als offengelegte
KI-Assistenz. [Individuelle Software](https://anesda-nord.de/individuelle-software)
· [Rechte und Herkunft](../NOTICE.md).

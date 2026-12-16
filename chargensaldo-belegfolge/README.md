# Chargensaldo nach Belegfolge

Ein eigenständiges Offline-Lernbeispiel mit erfundenen Daten. Es zeigt, warum
zwei verschiedene Belege mit gleichem Zeitstempel nicht zu einer einzigen
Buchung zusammengefasst werden sollten. Es ist keine ERPNext-Implementierung
und prüft keine realen Bestände.

Mit vorhandenem Node.js 24 im Verzeichnis ausführen

```sh
node --test audit.test.cjs
node audit.cjs
```

Das Beispiel startet mit 5 g. Der erste Beleg entnimmt 7 g und ergibt −2 g.
Der zweite fügt zum selben Zeitpunkt 7 g hinzu. Der Endsaldo ist wieder 5 g,
die zwischenzeitliche Unterschreitung bleibt im Ergebnis sichtbar.

Die Reihenfolge gleichzeitiger Belege wird durch das ausdrücklich angegebene
Feld `order` bestimmt. Zeilen desselben Belegs werden je Artikel, Lager,
Charge und Einheit zusammengefasst. Einheiten werden nicht umgerechnet.
Fehlende Eröffnungswerte gelten nur in diesem Modell als null. Reale Daten
benötigen eine belegte Eröffnung und eine fachlich vereinbarte Reihenfolge.

`node audit.cjs pfad/zur/beispiel.json` liest eine lokale Datei. Der Exitcode
ist 0 ohne Befund, 1 bei negativem Saldo und 2 bei ungültiger Eingabe. Das
Programm schreibt keine Bestände, verbindet sich mit keinem System und
überträgt keine Daten. Bitte nur erfundene Daten verwenden.

Herkunft und Rechte siehe [NOTICE](../NOTICE.md). Erstellt für Anesda Nord,
Martin Keller, offengelegte KI-Assistenz.

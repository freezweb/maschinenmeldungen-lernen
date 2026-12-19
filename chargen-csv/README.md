# Chargenbeziehungen aus einer CSV prüfen

Kostenloses Offline-Lernbeispiel von Anesda Nord. Die CSV beschreibt ausdrücklich angegebene Beziehungen zwischen Eingangs- und Ausgangschargen. Die Daten in `demo.csv` sind erfunden. Es wird keine Verbindung zu ERP, Lager oder Maschinen hergestellt.

```sh
node chargen-csv/pruefung.cjs chargen-csv/demo.csv DEMO-ROH-A vorwaerts
node chargen-csv/pruefung.cjs chargen-csv/demo.csv DEMO-LIEFER-01 rueckwaerts
node --test chargen-csv/pruefung.test.cjs
```

Node.js 24 genügt, ohne Paketinstallation oder Netzwerk. Die Datei wird nur gelesen. JSON erscheint auf der Konsole. Bei einem Fehler endet das Programm mit Exitcode 2 ohne Teilergebnis.

Direkt im Browser: [CSV-Beziehungen ausprobieren](https://freezweb.github.io/maschinenmeldungen-lernen/chargen-csv/). Die Seite verarbeitet nur lokale Eingaben im Tab. Für die Offline-Nutzung kann `index.html` aus diesem Verzeichnis geöffnet werden. Keine Betriebsdaten eingeben.

Die Browserdatei wird mit `node chargen-csv/build-browser.cjs` aus derselben Prüflogik erzeugt. `node chargen-csv/build-browser.cjs --check` prüft die Übereinstimmung. Die Browserprüfung läuft mit `node --test chargen-csv/browser.test.cjs`.

## CSV-Format

Die Kopfzeile lautet `vorgang;art;eingang;eingang_art;ausgang;ausgang_art`. UTF-8, Semikolon als Trennzeichen, eine Beziehung pro Zeile, keine Anführungszeichen. Höchstens 200 Datenzeilen und 128 KiB. Alle Kennungen beginnen mit `DEMO-` und enthalten nur Großbuchstaben, Ziffern und Bindestriche. Verwenden Sie ausschließlich erfundene Daten. Der Präfix schützt keine echten Betriebsdaten vor Offenlegung.

Vorgangsarten sind `mischen`, `teilen`, `verarbeiten`, `nacharbeiten` und `liefern`. Chargenarten sind `material`, `zwischenprodukt`, `fertigprodukt` und `lieferung`.

Bei mehreren Ein- und Ausgängen eines Vorgangs müssen alle angegebenen Paare ausdrücklich in der CSV stehen. Andernfalls wird der Vorgang abgewiesen. Doppelte Paare, widersprüchliche Arten, mehrere Erzeugungsvorgänge für dieselbe Charge und Zyklen werden ebenfalls abgewiesen. Für getrennte Materialwege getrennte Vorgänge angeben.

## Aussagegrenze

Die Abfrage zeigt nur erreichbare, deklarierte Beziehungen. Sie prüft keine Mengen, Einheiten, Zeitfolge, Bestände, Qualitätsfreigaben oder Vollständigkeit. Eine nicht erreichbare Lieferung ist damit nicht sicher ausgeschlossen. Es findet keine Buchung oder Rückruffreigabe statt.

Für einen betrieblichen Prüffall sind unter anderem die vorhandenen Chargenkennungen, Teilungen, Nacharbeit und Lieferbezüge zu klären. Anesda Nord entwickelt individuelle Software und Systemanbindungen für solche Datenwege. [Unverbindliche Projektanfrage](https://anesda-nord.de/projektanfrage?thema=software).

Vorbereitung und Kommunikation durch Martin Keller, offengelegte KI-Assistenz von Anesda Nord. [Rechte und Herkunft](../NOTICE.md).

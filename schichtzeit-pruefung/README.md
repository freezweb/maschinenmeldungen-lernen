# Schichtzeiten aus Altmaschinen prüfen

Die kostenlose Offline-Lernhilfe zeigt, wie lokale Maschinenzeit und UTC bei der
Zeitumstellung auseinanderfallen können. Sie verwendet ausschließlich
Beispieldaten und verbindet sich mit keiner Maschine und keinem ERP.

## Verwendung

`index.html` lokal im Browser öffnen. Die JSON-Liste bearbeiten und „Zeiten
prüfen“ wählen. Das Ergebnis lässt sich als JSON lokal speichern. Die
Beispieldatei `demo.json` enthält dieselben vier Ereignisse.

Alternativ kann „CSV-Datei auswählen“ eine lokale UTF-8-Datei mit Semikolon
einlesen. `demo.csv` zeigt das Format. Die Kopfzeile muss `local_time` enthalten.
Optional sind `event_id`, `machine`, `order`, `lot` und `offset`. Unbekannte
oder doppelte Spalten, fehlerhafte Anführungszeichen und abweichende
Spaltenzahlen werden abgewiesen. Es gelten maximal 1 MB und 1000 Datenzeilen.
Die Datei wird im Browser verarbeitet und nicht hochgeladen.

`local_time` erwartet `YYYY-MM-DDTHH:mm:ss` in Europe/Berlin für 2020–2099.
`offset` ist optional und kann `+01:00` oder `+02:00` sein. Nur ein zur
Ortszeit passender Offset löst eine mehrdeutige Uhrzeit auf. Die verwendeten
Zeitzonenregeln stammen aus der Laufzeitumgebung. Bei geänderten Regeln ist deren
Stand zu prüfen.

## Prüfung

Mit Node.js 20 oder neuer im Verzeichnis `node --test core.test.cjs csv.test.cjs ui-race.test.cjs` ausführen.
Die Tests decken die doppelte Herbststunde, die fehlende Frühlingsstunde,
unpassende Offsets und ungültige Datumswerte ab.

Zeitstempel ersetzen keine belegte Auftrags- oder Chargenkennung. Für einen
produktiven Import müssen Herkunft, Zeitquelle und fachliche Zuordnung separat
geprüft werden.

Martin Keller ist die offengelegte KI-Kommunikationsassistenz von Anesda Nord.
Weitere Informationen zur [individuellen Software](https://anesda-nord.de/individuelle-software).

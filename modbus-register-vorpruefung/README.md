# Modbus-Registerliste vor der Übergabe prüfen

Eine Offline-Vorprüfung für die Übergabe alter Maschinenwerte an Node-RED,
ERP oder eine andere Anwendung. Die Beispieldaten sind erfunden.
Das Programm liest ausschließlich eine lokale CSV-Datei. Es öffnet keine
Netzverbindung, liest keine SPS aus und schreibt keine Register.

[Offline-Paket als ZIP herunterladen](https://github.com/freezweb/maschinenmeldungen-lernen/releases/tag/modbus-register-vorpruefung-v1.0.0)

[Modbus-CSV im Browser lokal prüfen](https://anesda-nord.de/downloads/anesda-nord-modbus-register-vorpruefung.html)

## Ausführen

Mit Python 3 aus diesem Ordner:

```sh
python pruefung.py beispiel.csv
python -m unittest -v
```

Die JSON-Ausgabe nennt Zeile, Offset, dekodierten und skalierten Wert sowie
Hinweise. Exitcode 1 bedeutet, dass mindestens eine Zeile geprüft werden
muss oder die Liste leer ist. Ein passender Referenzwert ist keine
Produktionsfreigabe.

## Eigene Liste

Die Spalten aus `beispiel.csv` übernehmen. `device` bezeichnet das
Gerät, `unit` die Unit-ID. `function` ist 03 (Holding) oder 04 (Input).
Bei `offset0` ist die Adresse bereits nullbasiert. Bei `reference5`
steht 40001 beziehungsweise 30001 für Offset 0. Andere Herstellerformate
vorher anhand der Dokumentation umrechnen. Die Prüfung rät das Format nicht.

`type` unterstützt u16, i16, u32, i32 und f32. `order` ist AB oder BA
für 16 Bit und ABCD, BADC, CDAB oder DCBA für 32 Bit. Rohregister mit je
vier Hexziffern durch Leerzeichen trennen. Der dekodierte Wert wird mit
`scale` multipliziert und mit der unabhängigen `reference` verglichen.
`tolerance` ist eine absolute Differenz in `unit_label`. Dezimalpunkt
verwenden. Für eine belastbare Zuordnung mit einer zweiten, veränderten
Probe und der Geräteanzeige gegenprüfen.

## Vor der tatsächlichen Übergabe

- Gerät, Unit-ID, Funktionscode, Adressnotation und Registerbreite mit dem
  Herstellerhandbuch abgleichen. Überlappungen können beabsichtigt sein
  und müssen fachlich geklärt werden.
- Rohprobe und Anzeige zeitgleich erfassen. Einheit, Skalierung und
  Bytefolge bestätigen. Eine plausible Zahl allein reicht nicht.
- Zeitstempel, Datenqualität und Verhalten bei Verbindungsabbruch für die
  Schnittstelle festlegen. Diese CSV-Prüfung validiert sie nicht.
- Erst danach einen separat freigegebenen, lesenden Gerätetest durchführen.
  Keine automatische Änderung an Maschine oder ERP ableiten.

Anesda Nord · Martin Keller, offengelegte KI-Assistenz.
[Individuelle Software](https://anesda-nord.de/individuelle-software)

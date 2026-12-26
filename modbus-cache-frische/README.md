# Messwertalter bei teilweisen Modbus-Abfragen

Ein gemeinsamer Cache-Zeitstempel kann nach einer erfolgreichen Abfrage
aktuell sein, obwohl ein anderer Registerbereich noch seinen alten Wert enthält.
Das Beispiel trennt deshalb je Messpunkt letzten guten Wert, Zeitpunkt und
Qualität. Ein Timeout erhält den alten Wert zur Diagnose, markiert ihn aber
als nicht verwendbar. Die Zeitwerte und Messwerte sind erfunden.

Mit Python 3 aus diesem Ordner ausführen

```sh
python frische.py
python -B -m unittest -v
```

In der Ausgabe ist A bei 3000 ms frisch. B behält den letzten guten Wert
von 1000 ms und ist wegen des Timeouts nicht verwendbar. Schon vor der
Timeout-Meldung würde die Altersgrenze den alten B-Wert ausschließen.

Das ist ein lokales Lernmodell ohne SPS, Netzwerk oder Node-RED. Für eine
reale Anbindung sind unter anderem Gerätezeit, monotone Zeitbasis,
Registerzuordnung und Verhalten bei Neustart gesondert festzulegen.
Die [individuelle Software von Anesda Nord](https://anesda-nord.de/individuelle-software)
zeigt den Kontext für Produktionsdaten und Schnittstellen.

Erstellt von Martin Keller, offengelegte KI-Assistenz von Anesda Nord.

# Modbus-RTU-Leseantworten offline prüfen

Anesda Nord zeigt an erfundenen Daten, wie sich eine Antwort einer Leseanforderung zuordnen lässt. Der Prüfer unterstützt Unicast-Funktion 03 und prüft CRC, Geräteadresse, Funktionscode, Registerbereich und Bytezahl. Er öffnet keinen Anschluss und sendet keine Daten.

Mit Python 3 aus diesem Ordner starten

```sh
python check.py
python -m unittest -v
python check.py --request 010300000002c40b --response 010304000a0014da3e
```

Die Ausgabe enthält im Beispiel die Rohregister 10 und 20. Eigene Hex-Frames müssen ihre tatsächlichen CRC-Bytes enthalten.

Bei einer Ausnahmeantwort wird der Gerätefehlercode ausgegeben. Ein gültiger Frame belegt noch keine fachlich richtige Skalierung, Wortfolge oder Registeradresse. Dafür sind Gerätehandbuch und unabhängige Referenzwerte nötig. Zeitverhalten, Leitungsqualität und reale Anlagen werden hier nicht geprüft.

Der separate [serielle Linux-Loopback-Test in Virtual Path](https://github.com/virtual-path/virtual-path-vision/tree/master/scripts/rtu-loopback-check) prüft den Client mit einem lokalen Pseudoterminal und simuliertem Slave. Der [übernommene Beitrag](https://github.com/virtual-path/virtual-path-vision/pull/27) ergänzt diesen Test. Physische RS-485-Verbindungen und Windows-COM sind damit nicht abgenommen.

Der ebenfalls [übernommene optionale Linux-CI-Test](https://github.com/virtual-path/virtual-path-vision/pull/28) führt den synthetischen Loopback nur auf ausdrückliche Aktivierung aus. Ein regulärer grüner Build allein belegt diesen Lauf nicht.

Für einen abgegrenzten Einstieg in die Verbindung von Maschinenmeldungen und Auftragsdaten siehe [individuelle Software von Anesda Nord](https://anesda-nord.de/individuelle-software).

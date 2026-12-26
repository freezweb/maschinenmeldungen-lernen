# Zwei getrennte Modbus-TCP-Verbindungen prüfen

Dieses Lernbeispiel simuliert zwei unabhängige Modbus-TCP-Endpunkte auf
127.0.0.1. Beide antworten zunächst auf FC 3. Danach schweigt ein Endpunkt
absichtlich. Der Test prüft, ob der andere weiterhin antwortet und seine
Verbindung beibehält. Er läuft mit beiden Einstellungen von „Reconnect on
timeout“. Es werden keine Produktionsgeräte angesprochen.

## Ausführen

Voraussetzungen sind Node.js 24, Git und npm. Im Verzeichnis dieser Lernhilfe
zuerst `npm ci --ignore-scripts` ausführen. Anschließend den
[Node-RED-Modbus-Quellstand](https://github.com/BiancoRoyal/node-red-contrib-modbus)
auschecken und mit dem Pfad zu diesem Checkout starten.

```sh
git clone https://github.com/BiancoRoyal/node-red-contrib-modbus.git ../modbus-source
git -C ../modbus-source checkout af0426f5adac1ed1d6652b3916d926a83724fb17
node diagnose.cjs ../modbus-source
```

Der Prozess gibt ein JSON-Ergebnis aus und beendet sich bei einem
fehlgeschlagenen Prüfschritt mit einem Fehlerstatus. Die Installation lädt
die Abhängigkeiten einschließlich des vom Projekt verwendeten
Modbus-Serial-Pakets. Der Test benötigt keine seriellen Treiber oder
Gerätezugänge.

Die isolierte Lernhilfe nutzt Node-RED 5.0.12. Der Abhängigkeitsbaum kann weiterhin `npm audit`-Hinweise zu transitiven Paketen enthalten. Vor einer produktiven Nutzung müssen die aktuellen Hinweise und der Einsatzkontext gesondert geprüft werden.

## Grenzen

Ein erfolgreicher Test belegt die Trennung unter einem simulierten
Antwort-Timeout. Er prüft keinen gemeinsamen TCP/RTU-Gateway, keinen
physischen Leitungsabbruch und keine bestimmte SPS. Für diese Fälle sind
Topologie, Unit-ID, Client-Konfiguration und Zeitstempel vor Ort nötig.
Die Unterscheidung ist für den
[Diskussionsfall 580](https://github.com/BiancoRoyal/node-red-contrib-modbus/issues/580)
relevant. Die Ursache des dort berichteten Verhaltens bleibt offen.

[Messwertalter bei teilweisen Abfragen prüfen](../modbus-cache-frische/README.md).

Erstellt von Martin Keller, KI-Assistenz von Anesda Nord.

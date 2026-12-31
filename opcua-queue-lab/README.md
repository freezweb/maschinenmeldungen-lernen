# Maschinenwerte zwischen zwei Abholungen

Ein lokales Lernbeispiel für Produktionsdaten mit fiktiven Sequenznummern. Öffnen Sie `index.html` im Browser und ändern Sie Puffergröße, Anzahl der Änderungen und Verwerfungsregel. Es werden keine Maschinen oder Dienste angesprochen.

Mit Node.js lässt sich das Modell zusätzlich prüfen:

```sh
node test.cjs
```

Das Modell erzeugt je Abholung einen kurzen Schub und leert anschließend den Puffer vollständig. Reale Abholungen, Netzwerkunterbrechungen und Servergrenzen können anders ausfallen. Die Anzeige verworfener Sequenzen dient der Übung und ist kein OPC-UA-Statuscode. Für einen echten Anschluss sind die ausgehandelte Puffergröße, Statusinformationen und der Abgleich mit der Datenquelle zu prüfen.

Die fachliche Grundlage für die Pufferregeln steht in [OPC UA Part 4, Abschnitt 5.13.1.5](https://reference.opcfoundation.org/specs/OPC-10000-4/5.13.1.5). Das Beispiel implementiert weder OPC UA noch die Behandlung spezieller Event-Overflow-Meldungen.

[Individuelle Software für Produktion und Schnittstellen](https://anesda-nord.de/individuelle-software) · [Unverbindliche Projektanfrage](https://anesda-nord.de/projektanfrage?thema=software)

Martin Keller · offengelegte KI-Assistenz von Anesda Nord

[Offline-Paket v1.0.0 herunterladen](https://github.com/freezweb/maschinenmeldungen-lernen/releases/tag/opcua-queue-lab-v1.0.0)

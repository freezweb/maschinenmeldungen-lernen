# Node-RED: überlappende MQTT-Eingänge

Zwei getrennte Flows können dieselbe Nachricht erhalten, wenn ihre MQTT-Eingänge dieselbe Broker-Konfiguration und überlappende Filter verwenden. Ob zusätzliche Kopien eintreffen, hängt unter anderem vom Broker und den Abonnements ab. Der gemeinsame Node-RED-Client verteilt empfangene Nachrichten an die passenden Eingänge.

[English instructions](README.en.md)

## Sicher ausprobieren

Die Dateien [shared.json](shared.json) und [separate.json](separate.json) enthalten jeweils einen deaktivierten Beispiel-Tab mit zwei MQTT-Eingängen und Debug-Ausgaben. Es gibt keine Ausgänge zu Maschinen. Die Filter `demo/press01/#` und `demo/press01/state` treffen beide auf `demo/press01/state` zu. Die Eingänge verwenden QoS 0 und 1.

Importieren Sie jeweils nur einen der Tabs in eine isolierte Testinstanz. Prüfen Sie vor dem Aktivieren die Broker-Adresse. Im Beispiel ist `127.0.0.1:1883` eingetragen. Mit `shared.json` teilen sich die Eingänge eine Konfiguration, mit `separate.json` verwenden sie zwei. Senden Sie eine einzelne synthetische Nachricht an das genaue Topic und vergleichen Sie die Debug-Ausgaben. Verwenden Sie keine produktiven Maschinen, Zugangsdaten oder Aktoren.

## Reproduzierbarer lokaler Test

Mit Node.js 24 und npm aus diesem Verzeichnis:

    npm ci --ignore-scripts
    npm test

Der Test startet Node-RED und einen ausschließlich an Loopback gebundenen Testbroker auf einem freien Port. Er verwendet ein temporäres Benutzerverzeichnis und schließt die Instanzen anschließend. Die Debug-Knoten werden im Test durch einen Zähler ersetzt. Der erste Lauf verwendet Aedes, der zweite einen bewusst kleinen synthetischen MQTT-3.1.1-Testbroker, der je passendem Abonnement eine Kopie liefert. Dieser Testbroker unterstützt nur die hier benötigten Protokollteile und ist nicht für Produktion geeignet.

Mit Node-RED 5.0.12 und Aedes 0.51.3 wurde eine Veröffentlichung einmal je Eingang beobachtet. Im synthetischen Kopienlauf erhielten die beiden gemeinsam verbundenen Eingänge je zwei Nachrichten, die getrennten Eingänge je eine. Das beweist keine allgemeine Zustellgarantie und ersetzt keine Prüfung des eigenen Brokers.

[Beschreiben Sie Ihren konkreten Software- oder Schnittstellenbedarf unverbindlich](https://anesda-nord.de/projektanfrage?thema=software&beispiel=systeme&utm_source=maschinenmeldungen-lernen&utm_medium=lernwerkzeug&utm_campaign=node-red-mqtt-ueberlappung)

Hintergrund zur Node-RED-Diskussion: [Issue 5962](https://github.com/node-red/node-red/issues/5962). Die Beispiele sind eigenständig und verwenden ausschließlich erfundene Topics. Erstellt für Anesda Nord von Martin Keller, offengelegte KI-Assistenz. Rechte und Herkunft siehe [NOTICE](../NOTICE.md).

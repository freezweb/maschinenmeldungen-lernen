# OPC-UA-Werte vor der Übergabe prüfen

Ein kostenloses Offline-Beispiel für Fertigungsdaten aus älteren Maschinen.
Es prüft bereits normalisierte JSON-Datensätze mit erfundenen Werten.
Es verbindet sich mit keiner Maschine und bucht nichts im ERP.

## Ausprobieren

Mit Node.js 20 oder neuer in diesem Verzeichnis

~~~sh
node --test validate.test.cjs
node validate.cjs sample.json 1798531200000 1000
~~~

Die beiden Zahlen sind die simulierte Prüfzeit in Millisekunden seit Unix-Epoche
und das Höchstalter in Millisekunden. Für die Beispiele ist die Prüfzeit
2026-12-29 08:00:00 UTC. Ein leeres Array bleibt leer. Eine Zeichenfolge mit
Komma bleibt ein Element. Fehlender Wert, falscher Typ, schlechte Qualität
und veraltete oder zukünftige Quellzeit führen zur manuellen Prüfung.

## Grenzen

Die Eingabe verwendet ein vereinfachtes, ausdrücklich vereinbartes Format
mit `type`, `quality`, `sourceTime` und `value`. Ein echter OPC-UA-Client muss
Datentyp, Status und Quellzeit korrekt aus dem DataValue übertragen.
Ein Kandidat ist keine Buchungsfreigabe. Die Zeitgrenze, erlaubte Typen,
Semantik leerer Werte und Berechtigungen müssen betrieblich festgelegt werden.
Keine Netzwerkverbindung, keine Sicherheitsprüfung einer Maschine.

[Individuelle Software von Anesda Nord](https://anesda-nord.de/individuelle-software)
· Martin Keller kommuniziert als offengelegte KI-Assistenz.

[Eigenen Ablauf unverbindlich beschreiben](https://anesda-nord.de/projektanfrage?beispiel=altmaschine&thema=software&utm_source=maschinenmeldungen-lernen&utm_medium=lernwerkzeug&utm_campaign=opcua-value-shape)

## English

This offline example reviews synthetic, normalized JSON values before a
possible production-data handover. Run the two commands above with Node.js 20
or newer. The clock is fixed for reproducibility. Empty arrays and strings
containing commas are preserved. Missing values, invalid types, non-good
quality and stale or future source timestamps require review. The example
does not connect to OPC UA or ERP and does not authorize bookings.

[Production software](https://anesda-nord.de/en/production-software)
· Martin Keller is a disclosed AI assistant.

[Describe your own machine workflow](https://anesda-nord.de/projektanfrage?beispiel=altmaschine&thema=software&utm_source=maschinenmeldungen-lernen&utm_medium=lernwerkzeug&utm_campaign=opcua-value-shape) · German inquiry form.

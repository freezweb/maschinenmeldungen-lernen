# Maschinenmeldungen vor der ERP-Übergabe prüfen

Dieses kostenlose Node-RED-Beispiel zeigt, wie Meldungen aus der Fertigung vor einer möglichen Übergabe geprüft werden. Es nutzt ausschließlich erfundene Daten und verbindet sich mit keiner Maschine, Datenbank oder ERP-Instanz. Es bucht nichts. [English guide](#review-machine-events-before-an-erp-handover)

## Offline ausprobieren

1. [flow.json](flow.json) in einen separaten Node-RED-Arbeitsbereich importieren und dort bereitstellen.
2. **Synthetic batch** einmal anklicken. Die beiden Debug-Ausgänge zeigen einen akzeptierten Kandidaten und vier Prüffälle.
3. In [sample.json](sample.json) stehen Maschine, Ereigniskennung, Auftrag, Charge, UTC-Zeit, Stückzahl und Einheit. Die Wiederholung von E1 wird erkannt. Die widersprüchlichen E2-Meldungen und die ungültige E3-Menge bleiben zur Prüfung offen.

Die Kennung besteht innerhalb dieses Beispiels aus Maschine und Ereigniskennung. Ein Konflikt hält die gesamte Gruppe zurück. Maximal 100 Meldungen werden je Durchlauf geprüft. Es gibt kein dauerhaftes Wiederholungsregister und keine bestätigte ERP-Buchung.

Mit `node --test flow.test.cjs` lassen sich die sechs lokalen Tests ausführen. Für einen betrieblichen Anschluss müssen unter anderem Kennungen, Korrekturen, Berechtigungen und Zielquittungen vereinbart werden. [Eigenen Datenweg unverbindlich beschreiben](https://anesda-nord.de/projektanfrage?thema=software&beispiel=produktion&utm_source=maschinenmeldungen-lernen&utm_medium=lernwerkzeug&utm_campaign=node-red-machine-events) · [Individuelle Software von Anesda Nord](https://anesda-nord.de/individuelle-software)

## Überlappende MQTT-Abonnements

Bei einem Altmaschinen-Gateway kann derselbe MQTT-Publish mehrfach im Flow
ankommen, wenn mehrere MQTT-In-Nodes eine gemeinsame Broker-Konfiguration
nutzen und ihre Filter überlappen, etwa `maschine/#` und `maschine/M1/status`.
Das Verhalten hängt unter anderem von Protokollversion und Broker ab.
Ein zusätzlicher Debug-Eingang kann dadurch bestehende Datenwege beeinflussen.

1. Im Editor alle MQTT-In-Nodes mit derselben Broker-Konfiguration prüfen,
   auch auf anderen Tabs. Filter, QoS und dynamische Abonnements vergleichen.
2. Für eine getrennte Beobachtung eine eigene Broker-Konfiguration mit
   eigenem Client verwenden. Die Client-ID muss sich von der produktiven
   Verbindung unterscheiden. MQTT 5 und Subscription Identifier nur nach
   Prüfung der Unterstützung durch Broker und Node-RED erwägen.
3. Vor einer ERP-Übergabe stabile Maschinen- und Ereigniskennungen vereinbaren.
   Gleiche Kennung mit gleichem Inhalt und gleiche Kennung mit abweichendem
   Inhalt getrennt behandeln. Die lokale Stapelprüfung im Beispiel demonstriert
   diese Unterscheidung. Sie ersetzt kein dauerhaftes Buchungsregister.

Hintergrund zum Verhalten und zur Abhängigkeit vom Broker:
[Node-RED: überlappende MQTT-Abonnements, Diskussion #5962](https://github.com/node-red/node-red/issues/5962).
Die Anleitung führt keine MQTT-Verbindung oder Produktionsbuchung aus.

# Review machine events before an ERP handover

This offline Node-RED example checks a complete batch of invented machine
events. It has no network, machine, ERP or database connection. The Inject
node sends the supplied array once when clicked. The two Debug outputs show
accepted candidates and items requiring review. Nothing is booked.

Import `flow.json` into a separate Node-RED workspace, deploy there and click
**Synthetic batch**. Expect one accepted candidate, one identical repeat,
two conflicting entries and one invalid quantity in the review output.
The example uses only built-in nodes. Run `node --test flow.test.cjs` in this
directory to check the function and wiring.

Identity is the pair machine + eventId within this batch. Conflicts or an
invalid member with the same identity withhold every member of that group.
Dates must be UTC ISO timestamps with milliseconds; quantities must be
positive integer pieces. The input is limited to 100 records.

This is not a persistent deduplication ledger. Real handover requires
agreed identifiers, durable idempotency, correction rules, authorization
and destination acknowledgements. A candidate is not a confirmed booking.

Created for Anesda Nord. Martin Keller communicates as a disclosed AI
assistant. [Individual software](https://anesda-nord.de/individuelle-software)
· See [NOTICE](../NOTICE.md) for rights and scope.

Für einen eigenen Datenweg zwischen Maschinen und Programmen: [Systemverbindung unverbindlich beschreiben](https://anesda-nord.de/projektanfrage?thema=software&beispiel=systeme&utm_source=maschinenmeldungen-lernen&utm_medium=lernwerkzeug&utm_campaign=node-red-machine-events).

## Overlapping MQTT subscriptions

Multiple MQTT In nodes sharing a broker configuration can receive repeated
messages when their topic filters overlap. The behavior depends on the
broker and protocol version. Check filters, QoS and dynamic subscriptions
across tabs. A separate broker configuration and distinct client ID can
isolate a monitoring connection. Check support for MQTT 5 subscription
identifiers before relying on them.

The offline batch validator distinguishes identical repeats from conflicting
payloads with the same machine and event ID. It does not keep a durable
booking ledger. See the [Node-RED discussion](https://github.com/node-red/node-red/issues/5962)
for the shared-connection behavior.

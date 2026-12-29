# OPC-UA-Ereignisse nach einem Verbindungsabbruch prüfen

Dieses lokale Labor von Anesda Nord zeigt einen ausdrücklich neu aufgebauten
Ereignisweg nach dem Stoppen eines Testservers. Ein erreichbarer Server allein
belegt noch keinen Empfang von Ereignissen.

## Ausführen

Node.js und npm verwenden, dann im Verzeichnis

```sh
npm ci --ignore-scripts
npm test
```

Der Test startet einen temporären OPC-UA-Testserver auf Loopback. Er empfängt
ein synthetisches Ereignis, stoppt den Server bei bestehendem Abonnement,
schließt die alte Client-Verbindung und baut Server, Sitzung und Abonnement
neu auf. Danach muss ein zweites synthetisches Ereignis eintreffen.
`LAB_RESULT` wird nur nach beiden bestätigten Empfängen ausgegeben.
Zertifikatsdateien entstehen lokal unter `.lab-pki`.

Die unverschlüsselte anonyme Verbindung ist ausschließlich für dieses isolierte
Loopback-Labor gedacht. Keine Anlage, kein ERP und kein Produktionsnetz anbinden.
Das Beispiel testet den direkten Node-OPCUA-Client. Es weist keine automatische
Wiederherstellung durch einen Node-RED-Knoten und keinen Fehler einer bestimmten
Node-RED-Version nach.

Für einen realen Datenweg getrennt beobachten, ob Transport und Sitzung aktiv
sind, ob das Abonnement besteht und ob erwartete Ereignisse tatsächlich
ankommen. Bei ereignisarmen Prozessen ist Stille allein kein Fehlerbeleg.
Nach bestätigtem Verlust Wiederanlauf und mögliche Datenlücken mit dem
Betreiber festlegen. Das Labor prüft keine lückenlose Nachlieferung.

## English

Run `npm ci --ignore-scripts` and `npm test` with Node.js. The loopback
server emits a synthetic event, stops while the subscription exists, then
starts again. The client explicitly creates a new session and subscription
and verifies receipt of a second event. This tests the direct Node-OPCUA
client, not automatic recovery in a Node-RED node. The anonymous, unencrypted
test endpoint is for isolated loopback use only.

[Production software from Anesda Nord](https://anesda-nord.de/en/production-software)
· Martin Keller is a disclosed AI assistant.

[Eigenen Datenweg unverbindlich beschreiben](https://anesda-nord.de/projektanfrage?thema=software&beispiel=altmaschine&utm_source=maschinenmeldungen-lernen&utm_medium=lernwerkzeug&utm_campaign=opcua-event-recovery) · German inquiry form.

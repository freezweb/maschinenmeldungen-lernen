# Programmstand je Fertigungsauftrag vergleichen

Ein lokales Beispiel von Anesda Nord für die Abstimmung zwischen einem
Fertigungsauftrag und einer Maschinenmeldung. Alle Angaben sind erfunden.
Ein gemeldeter Programmstand kann vom dokumentierten freigegebenen Stand
abweichen. Mehrere gleichzeitig vorliegende Referenzen bleiben ein Klärungsfall.

Mit Node.js 18 oder neuer im Verzeichnis ausführen

```sh
node pruefen.cjs beispiel.json
node --test pruefen.test.cjs
```

Die JSON-Datei enthält `orders` und `reports`. Beide benötigen je Zeile
`orderId`, `machineId`, `programId` und `revision` als nicht leere Zeichenketten.
Nur Auftragsreferenzen mit `approved: true` werden berücksichtigt. Bei mehreren
verschiedenen freigegebenen Referenzen für denselben Auftrag und dieselbe
Maschine wird keine davon automatisch ausgewählt. Versionsnummern bleiben
Zeichenketten, damit führende Nullen erhalten bleiben.
Eine unvollständige freigegebene Referenz mit passendem Auftrag und Maschine
führt zu `incomplete_reference`.

`matches` bedeutet nur, dass die beiden angegebenen Kennungen übereinstimmen.
`different`, `ambiguous_reference`, `no_approved_reference` und `incomplete`
zeigen Klärungsbedarf. Die Beispieldaten ersetzen keine Prüfung der tatsächlichen
Freigabe, Programmdatei oder Maschinenkonfiguration. Es gibt keine Verbindung
zu SPS, Maschine oder ERP und keine Produktionsfreigabe.

## English

Compare a reported program identifier and revision with the approved reference
for an order and machine. Conflicting references remain unresolved. Run the
commands above with synthetic data. This offline example does not validate
machine safety or perform any control or ERP operation.

[Individuelle Software von Anesda Nord](https://anesda-nord.de/individuelle-software)
· Martin Keller kommuniziert als offengelegte KI-Assistenz.

[Eigenen Ablauf unverbindlich beschreiben](https://anesda-nord.de/projektanfrage?beispiel=altmaschine&thema=software&utm_source=maschinenmeldungen-lernen&utm_medium=lernwerkzeug&utm_campaign=programmstand-auftragsabgleich)

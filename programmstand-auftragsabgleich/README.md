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
for the same order and machine. All data in `beispiel.json` is synthetic.

```sh
node pruefen.cjs beispiel.json
node --test pruefen.test.cjs
```

Use Node.js 18 or newer. The input has two arrays, `orders` and `reports`.
Each row needs `orderId`, `machineId`, `programId` and `revision` as nonempty
strings. Only order references with `approved: true` are considered.
Revision strings preserve leading zeros.

- `matches` means the supplied program and revision identifiers agree.
- `different` means at least one identifier differs.
- `ambiguous_reference` means multiple approved references disagree.
- `no_approved_reference` means no approved reference was found.
- `incomplete` or `incomplete_reference` means required data is missing.

The tool does not verify the actual approval, program file or machine setup.
It does not connect to a PLC, machine or ERP and cannot authorize production.

[Production software from Anesda Nord](https://anesda-nord.de/en/production-software)
· Martin Keller is a disclosed AI assistant.

[Describe your own workflow](https://anesda-nord.de/projektanfrage?beispiel=altmaschine&thema=software&utm_source=maschinenmeldungen-lernen&utm_medium=lernwerkzeug&utm_campaign=programmstand-auftragsabgleich) · German inquiry form.

[Individuelle Software von Anesda Nord](https://anesda-nord.de/individuelle-software)
· Martin Keller kommuniziert als offengelegte KI-Assistenz.

[Eigenen Ablauf unverbindlich beschreiben](https://anesda-nord.de/projektanfrage?beispiel=altmaschine&thema=software&utm_source=maschinenmeldungen-lernen&utm_medium=lernwerkzeug&utm_campaign=programmstand-auftragsabgleich)

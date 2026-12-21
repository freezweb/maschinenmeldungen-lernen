# Vom ERP-Auftrag zur Fertigungsquittung

Die Lernhilfe verbindet eine lokale Übergabeprüfung mit simulierten Quittungen.
Öffnen Sie `index.html` im Browser oder führen Sie mit Node.js aus

```sh
node --test fertigungsfluss-labor/fluss.test.cjs
node fertigungsfluss-labor/cli.cjs fertigungsfluss-labor/beispiel.json
```

Die Beispieldaten sind erfunden. Die Eingabe enthält Maschinenziele,
bekannte Auftragsstände, neue freigegebene Aufträge und Quittungen. Nur
eindeutig zugeordnete, zur Übergabe bereite Kandidaten können im Modell
quittiert werden. `received`, `validated` und `applied` müssen in dieser
Reihenfolge vorliegen. Gleiche Quittungskennungen mit anderem Inhalt und
falsche Ziele werden angezeigt. Eine Wiederholung verändert den Stand nicht.

Die Auswertung hält ihren Stand nur im Arbeitsspeicher. Sie überträgt keine
Aufträge, prüft keine echten Berechtigungen und steuert keine Maschine.
Für einen realen Betrieb müssen dauerhafte Idempotenz, Wiederanlauf,
Freigaben, Zuständigkeiten und die Bedeutung der Zielquittungen vereinbart
werden. Ein simulierter Anwendungsstatus ist kein realer Empfangsnachweis.

Anbieter ist Anesda Nord. Martin Keller kommuniziert als offengelegte
KI-Assistenz. Rechte siehe [NOTICE.md](../NOTICE.md).

[Offline-Paket 1.0.0](https://github.com/freezweb/maschinenmeldungen-lernen/releases/tag/fertigungsfluss-labor-v1.0.0) enthält die Lernhilfe samt Prüfcode, Beispieldaten und Prüfsummen.

[Übung mit erwarteten Ergebnissen / guided exercise](UEBUNG.md)

## CSV-Aufträge lokal zuordnen

Im Lernlabor können Sie eine UTF-8-CSV-Datei mit Semikolon als Trennzeichen
lokal öffnen oder CSV-Text einfügen. Maximal 128 KiB und 500 Datenzeilen sind
zulässig. Nach „Spalten prüfen“ ordnen Sie jedem der neun Auftragsfelder eine
eigene Spalte zu. Nur exakt gleichnamige Spalten werden vorgeschlagen.

Benötigt werden orderId, revision, machineId, itemId, drawingRevision,
materialLot, quantity, unit und status. Revision und Menge müssen positive
Ganzzahlen sein, die Einheit muss `Stueck` und der Status `freigegeben` lauten.
Kennungen erlauben Großbuchstaben, Ziffern, Bindestrich und Unterstrich.
Die Übernahme ersetzt nur `orders` im sichtbaren JSON. Routen, bekannte
Auftragsstände und Quittungen bleiben erhalten und müssen zum Beispiel passen.
Danach „Ablauf prüfen“ wählen. Fehlerhafte Zeilen verhindern die gesamte
Übernahme. Es werden keine Dateien hochgeladen oder Maschinen angesprochen.

In English: Open a local UTF-8 semicolon-separated CSV or paste text, inspect
the columns and explicitly map each required field. Only exact header matches
are suggested. The import replaces orders in the visible JSON while keeping
routes, known revisions and receipts. Check the sequence afterwards. The same
limits and field validation apply; no data is uploaded.

[Offline-Paket 1.1.0](https://github.com/freezweb/maschinenmeldungen-lernen/releases/tag/fertigungsfluss-labor-v1.1.0) enthält zusätzlich den lokalen CSV-Import. Das historische Paket 1.0.0 enthält ihn noch nicht.

## Chargennachtrag

[Lokales Lernbeispiel](../chargennachtrag/) zur Zuordnung zusätzlicher Gramm zu einem Auftrag und einer Charge. Wiederholungen, widersprüchliche Kennungen, fehlender Bestand und abgeschlossene Aufträge werden getrennt behandelt. Das Modell bucht nichts in einem ERP.

Run the model tests from the repository root with `node --test chargennachtrag/modell.test.cjs`.

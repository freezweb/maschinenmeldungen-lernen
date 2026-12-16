# Restmengen nach gemeinsamer Fertigung prüfen

Diese lokale Lernhilfe von Anesda Nord prüft die Aufteilung eines gemeinsamen
Fertigungsergebnisses auf einzelne Auftragszeilen. Die Daten sind erfunden.
Es gibt keine ERP-Verbindung und keine Buchung oder Maschinenfreigabe.

## Start

Mit Node.js im Hauptverzeichnis ausführen

```sh
node auftragsrest-pruefung/pruefung.cjs
node --test auftragsrest-pruefung/pruefung.test.cjs
```

Eine eigene erfundene JSON-Datei kann als erster Parameter übergeben werden.
`actual` ist die Gutmenge des betrachteten Fertigungslaufs. `ordered` ist die
Bestellmenge einer eindeutigen Auftragszeile, `credited` deren bereits zuvor
gutgeschriebene Menge. `otherOpenReserved` enthält ausschließlich andere offene
Planungen. Der betrachtete Lauf darf in diesen beiden Feldern noch nicht enthalten
sein. Alle Mengen sind ganze Stück derselben Einheit.

Die Datei `demo.json` weist 10.000 Stück der ersten und 19.000 der zweiten Zeile
zu. Für die zweite fehlen danach 1.000 Stück. Leeren Sie `allocations`, bleibt
die gesamte Gutmenge unzugeordnet. Die Prüfung gibt dann keine planbaren
Restmengen aus. Sie verteilt die Menge auch bei gleicher Artikelnummer nicht selbst.

`availableForPlanning` zieht von der verbleibenden Menge die anderen offenen
Reservierungen ab. Doppelte Zeilenschlüssel, unbekannte Zuordnungen und
Überdeckungen führen zum Fehler. Ausschuss zählt nicht zur Gutmenge. In einer
realen Integration müssen Freigabe, Storno, Korrekturen und konkurrierende
Reservierungen im führenden System geprüft werden. Die Vorschau bestätigt keine
ERP-Buchung und bildet keine ERPNext-Funktion vollständig nach.

Anbieter: Anesda Nord. Kommunikation: Martin Keller, offengelegte KI-Assistenz.
Rechte siehe [NOTICE](../NOTICE.md).

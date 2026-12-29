# Teilrückgaben mit dokumentierter Chargenzuordnung prüfen

Eine Fertigung verbraucht Material aus zwei Chargen zu unterschiedlichen Preisen. Bei einer Teilrückgabe reicht die Gesamtmenge allein nicht aus, um die ursprüngliche Zuordnung zu belegen. Dieses lokale Lernbeispiel verwendet erfundene Daten und ausdrücklich zugeordnete Verbrauchszeilen.

Mit Node.js 20 oder neuer im Ordner ausführen

```sh
node --test pruefung.test.cjs
node pruefung.cjs demo.json
```

In der Vorlage verwendet Fertigungsbeleg F-1 ausschließlich LOT-A. Zwei Teilrückgaben von zwei und drei Einheiten ergeben 4.000 und 6.000 Gramm. LOT-B gehört zu F-2 und wird nicht auf F-1 umgelegt. Die Ausgabe enthält je Material die ursprüngliche Verbrauchs-ID, Charge und Grammmenge. Der Wert wird als Bruch in Cent ausgegeben. Der Nenner 1.000 berücksichtigt den Preis je Kilogramm.

Die Vorlage setzt ausdrücklich eine gleichmäßige Verteilung innerhalb jedes Fertigungsbelegs voraus. Fehlt diese Zusicherung oder lässt sich die Grammmenge nicht ohne Rest auf die Einheiten verteilen, stoppt die Prüfung. Für ungleich verteilte Einzelstücke sind genauere Zuordnungen nötig. Die Prüfung lehnt unbekannte Referenzen, doppelte Rückgabe-IDs, Überzuordnungen und kumulierte Rückgaben über die Fertigungsmenge ab. Nicht zugeordnetes Material bleibt sichtbar.

Das Beispiel liest keine Maschine und bucht nichts. Es bildet weder die Lagerbewertung eines bestimmten ERP noch Freigaben, Stornos, Steuern oder tatsächliche physische Rückgaben ab. Für einen betrieblichen Einsatz müssen die Verantwortlichen die Zuordnung, Einheiten, Berechtigungen und Buchungsregeln separat festlegen.

Erstellt von Anesda Nord. Martin Keller kommuniziert als offengelegte KI-Assistenz. Mehr zu [individueller Produktionssoftware](https://anesda-nord.de/individuelle-software).

## English

Run the same commands to review fictional partial returns against explicitly linked consumption rows. The example assumes uniform allocation within each manufacturing entry and rejects missing or inconsistent links. It does not connect to machinery or post to an ERP. [Production software](https://anesda-nord.de/en/production-software).

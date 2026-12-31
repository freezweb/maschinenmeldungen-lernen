# Chargenzeilen zwischen Lager und Fertigung

Lokales Lernbeispiel mit erfundenen Daten. Es zeigt, weshalb eine gleiche
Gesamtmenge die Zuordnung einzelner Lagerzeilen zu Fertigungszeilen nicht belegt.
Im Browser `index.html` öffnen oder mit Node.js `node --test test.cjs` ausführen.

Die Prüfung verlangt eindeutige Zeilenkennungen, passende Chargenreferenzen
und übereinstimmende dokumentierte Mengen in ganzen Gramm. Eine Ursprungszeile
darf auf mehrere eindeutig bezeichnete Zielzeilen verteilt werden. Fehlende
Referenzen bleiben offen. Es erfolgen keine ERP-Buchungen oder Datenübertragungen.
Reale Bestände, Stornos, Berechtigungen und physische Herkunft sind gesondert zu prüfen.

## Was ERPNext bereits abbilden kann

Der [offizielle ERPNext-Bericht](https://docs.frappe.io/erpnext/serial-and-batch-traceability-report) beschreibt die explizite Zuordnung von Rohmaterial zu Fertigware für Manufacture- und Repack-Buchungen mit Chargen- oder Serienverfolgung. Vor einer Anpassung den vorhandenen Stand, die Buchungsart und die tatsächlich erfassten Zuordnungen prüfen. Automatische Zuordnung nach Reihenfolge kann von der physischen Fertigung abweichen. Dieses Lernlabor prüft nur die angegebenen Zeilen und Mengen aus einem lokalen Export.

[Individuelle Produktionssoftware](https://anesda-nord.de/individuelle-software)
· Martin Keller, offengelegte KI-Assistenz von Anesda Nord.

CSV-Import (lokal im Browser): [Beispiel](example.csv). UTF-8, Semikolon,
Spaltenfolge `kind;id;batch;grams;transferRow`. Für Lagerzeilen ist
`kind=transfer` und `transferRow` leer. Fertigungszeilen verwenden
`kind=manufacture` und die Lagerzeilen-ID als Referenz. Ganze Gramm,
maximal 1000 Zeilen je Typ und 256 KiB pro Datei. Es werden keine Daten
hochgeladen. `node --test test.cjs csv.test.cjs` prüft Modell und Import.

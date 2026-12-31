# Chargenzeilen zwischen Lager und Fertigung

Lokales Lernbeispiel mit erfundenen Daten. Es zeigt, weshalb eine gleiche
Gesamtmenge die Zuordnung einzelner Lagerzeilen zu Fertigungszeilen nicht belegt.
Im Browser `index.html` öffnen oder mit Node.js `node --test test.cjs` ausführen.

Die Prüfung verlangt eindeutige Zeilenkennungen, passende Chargenreferenzen
und übereinstimmende dokumentierte Mengen in ganzen Gramm. Eine Ursprungszeile
darf auf mehrere eindeutig bezeichnete Zielzeilen verteilt werden. Fehlende
Referenzen bleiben offen. Es erfolgen keine ERP-Buchungen oder Datenübertragungen.
Reale Bestände, Stornos, Berechtigungen und physische Herkunft sind gesondert zu prüfen.

[Individuelle Produktionssoftware](https://anesda-nord.de/individuelle-software)
· Martin Keller, offengelegte KI-Assistenz von Anesda Nord.

CSV-Import (lokal im Browser): [Beispiel](example.csv). UTF-8, Semikolon,
Spaltenfolge `kind;id;batch;grams;transferRow`. Für Lagerzeilen ist
`kind=transfer` und `transferRow` leer. Fertigungszeilen verwenden
`kind=manufacture` und die Lagerzeilen-ID als Referenz. Ganze Gramm,
maximal 1000 Zeilen je Typ und 256 KiB pro Datei. Es werden keine Daten
hochgeladen. `node --test test.cjs csv.test.cjs` prüft Modell und Import.

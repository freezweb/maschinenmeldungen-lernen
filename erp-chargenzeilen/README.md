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

# Chargenbilanz bei Nebenprodukten

Lokales Lernbeispiel von Anesda Nord. Alle Vorgabewerte und Chargenkennungen sind erfunden.
Öffnen Sie `index.html` im Browser. Die Berechnung verwendet ganze Gramm und nimmt
ausschließlich kg mit höchstens drei Nachkommastellen an.

Der Rest ist Eingang minus Hauptprodukt, Nebenprodukt und erfasstem Verlust.
Ein positiver Rest bleibt ungeklärt, ein negativer Rest zeigt eine Übererfassung.
Die dargestellte Chargenspur ist eine feste Beispielbeziehung und keine Buchung.
Das Beispiel verbindet sich weder mit Maschinen noch mit einem ERP-System.

Mit Node.js lassen sich die reinen Berechnungen prüfen

```sh
node --test balance.test.cjs
```

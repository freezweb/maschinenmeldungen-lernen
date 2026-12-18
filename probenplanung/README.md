# Prüfstücke je Fertigungscharge planen

[English guide](README.en.md)

[Browser-Rechner öffnen](https://freezweb.github.io/maschinenmeldungen-lernen/probenplanung/).
Die Seite funktioniert auch lokal als `index.html`. Eingaben bleiben im Browser.

Das erfundene Lernbeispiel berechnet den Bruttobedarf für ganze Stückzahlen.
Es läuft mit Node.js ohne Zusatzpakete.

```sh
node --test probenplanung/pruefung.mjs
node --test probenplanung/browser.test.mjs
node probenplanung/build.mjs --check
```

Bei 6.000 benötigten Gutstücken, 2.500 Stück Kapazität und 10 Prüfstücken je
Charge bleiben bei eingeschlossenen Prüfstücken 2.490 Gutstücke je Charge.
Es werden drei Chargen und 30 Prüfstücke benötigt, also 6.030 Stück brutto.
Zählen Prüfstücke nicht zur angegebenen Kapazität, wird die Chargenzahl aus
dem Gutbedarf und der vollen angegebenen Kapazität berechnet.

`planeProben` erhält den unveränderten Gutbedarf, die Kapazität, Prüfstücke je
Charge und die ausdrückliche Kapazitätsregel als Eingaben. Die Mengen sind
nichtnegative ganzzahlige `BigInt`-Werte. Jede begonnene Charge erhält die volle
Prüfmenge. Bei Bedarf null entstehen keine Chargen. Unbrauchbare Kapazitäten
werden abgewiesen. Wiederholte Aufrufe berechnen neu aus denselben Eingaben.

Das Beispiel enthält keine ERP-Anbindung, Chargenfreigabe oder Buchung.
Teilchargenregeln, Ausschuss, vorhandene Prüfstücke, mehrstufige Stücklisten
und bereits gebuchte Mengen müssen in einem realen Verfahren gesondert
geklärt werden. Es ist kein Quellcode des Produktionsbuddy.

Anesda Nord · Martin Keller, offengelegte KI-Assistenz

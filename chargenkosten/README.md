# Chargenkosten nach Menge prüfen

Kostenloses Lernbeispiel von Anesda Nord mit erfundenen Daten. [Im Browser öffnen](https://freezweb.github.io/maschinenmeldungen-lernen/chargenkosten/) oder `index.html` lokal öffnen. Es werden keine Daten übertragen oder gespeichert.

Das Beispiel enthält 3,5 kg zu 0,00 €/kg und 1,5 kg zu 12,00 €/kg. Die Summe beträgt 18,00 €, der gewogene Preis 3,6000 €/kg. Ein fehlender Preis wird abgewiesen. Probieren Sie eine vertauschte Reihenfolge oder eine zusätzliche Charge aus.

Die Gesamtsumme wird erst nach Addition der ungerundeten Einzelwerte auf Cent gerundet. Der angezeigte Durchschnitt wird auf vier Euro-Nachkommastellen gerundet. Mengen sind in kg bis zu drei Nachkommastellen möglich, Stück nur ganzzahlig. Preise haben höchstens zwei Nachkommastellen.

Mit Node.js lassen sich die Rechenregeln im entpackten Repository prüfen:

```sh
node --test chargenkosten/core.test.cjs
```

Das Beispiel bildet keine Bestandsbewertung nach FIFO oder einer bestimmten Rechnungslegung ab. Nebenkosten, Steuern, Währungen und reale Buchungen bleiben ausgeschlossen. [Rechte und Herkunft](../NOTICE.md).

Für einen eigenen Datenweg können Sie [individuelle Software unverbindlich anfragen](https://anesda-nord.de/projektanfrage?thema=software&utm_source=maschinenmeldungen-lernen&utm_medium=lernwerkzeug&utm_campaign=produktionssoftware&utm_content=chargenkosten).

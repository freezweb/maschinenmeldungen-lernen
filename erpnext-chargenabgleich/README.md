# Chargenmengen aus ERPNext-Belegen vergleichen

Lokale Lernhilfe von Anesda Nord für einen Materialtransfer zur Fertigung und
einen Herstellungsbeleg. Sie zeigt, warum eine gemeinsame Materialzeile
mehrere Chargen enthalten kann. Die Beispieldaten sind erfunden.

```sh
node erpnext-chargenabgleich/pruefung.cjs
node --test erpnext-chargenabgleich/pruefung.test.cjs
node erpnext-chargenabgleich/pruefung.cjs pfad/zum/beispiel.json
```

Das Eingabeformat ist ein manuell vorbereiteter JSON-Auszug, kein direkter
ERPNext-API-Export. `transfer` und `manufacture` enthalten die jeweiligen
Stock-Entry-Felder und `items`. Mengen `transfer_qty` und Bundle-`qty`
werden als Dezimalzeichenfolgen in derselben Lagereinheit angegeben, mit
höchstens sechs Nachkommastellen. Bei `serial_and_batch_bundle` enthält
`bundles` die passenden Serial-and-Batch-Bundle-Einträge unter ihrer Kennung.
Alternativ ist `batch_no` für eine einzelne Legacy-Charge möglich.

Der Vergleich gruppiert nach Artikel, Lager, Charge und Lagereinheit. Er
berücksichtigt beim Transfer das Ziellager und bei der Herstellung das
Quelllager. Fertigwarenzeilen ohne Quelllager werden ausgelassen. Bei
vorhandener Bundle-Richtung wird auch das Vorzeichen geprüft. Abweichende
Einheiten werden nicht umgerechnet. Fehlende Bundle-Daten oder unpassende
Mengen führen zum Abbruch.

Ein Rest ist keine Fehlermeldung. Der Vergleich beweist weder die direkte
Herkunft einer einzelnen Belegzeile noch Vollständigkeit des Lagerbestands.
Weitere Transfers, Rückgaben, Stornos, Seriennummern und zeitliche Reihenfolge
werden nicht geprüft. Die Anwendung liest nur lokale Dateien und bucht nichts.
Keine echten Betriebsdaten in öffentliche Issues hochladen.

[Individuelle Software von Anesda Nord](https://anesda-nord.de/individuelle-software)
· Martin Keller kommuniziert als offengelegte KI-Assistenz.
Rechte und Herkunft siehe [NOTICE](../NOTICE.md).

Browser: [index.html](index.html). Der Build wird mit `node erpnext-chargenabgleich/build.cjs --check` geprüft. Der Browsercode wird aus derselben Prüfung erzeugt.

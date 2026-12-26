# Teil-Demontage und Materialherkunft prüfen

Dieses kostenlose Offline-Beispiel von Anesda Nord zeigt, warum bei einer
Teil-Demontage die Zuordnung zum einzelnen Fertigungseintrag wichtig ist.
Alle Daten sind erfunden. Es wird kein ERP angesprochen und nichts gebucht.

## Beispiel

Vier Fertigteile aus FERTIG-1 verwenden 8 kg aus DEMO-CHARGE-A zu 4 €/kg.
Sechs Fertigteile aus FERTIG-2 verwenden 12 kg aus DEMO-CHARGE-B zu 7 €/kg.
Bei der Rückgabe von zwei bzw. drei Fertigteilen ergeben sich 4 kg A für
16 € und 6 kg B für 42 €. Eine pauschale Verteilung über den gesamten Auftrag
könnte bei gleicher Gesamtmenge die falsche Charge und den falschen Wert liefern.

```sh
python zuordnung.py
python -m unittest -v test_zuordnung.py
```

Mit `python zuordnung.py andere-beispieldaten.json` kann eine eigene lokale
Testdatei im Format von `beispiel.json` geprüft werden. Dezimalzahlen als Text
mit Punkt angeben. Mengen sind kg, Preise €/kg und Fertigteilzahlen ganzzahlig.
Ergebnisse sind exakte Brüche, wenn eine Teilmenge nicht endlich darstellbar ist.
Fehlende Quellzuordnungen, unbekannte Zeilen, doppelte JSON-Felder und zu große
Rückgaben werden abgewiesen. Die Zuordnung wird nicht aus einem Gesamtbestand erraten.

Die Teilmengenrechnung setzt innerhalb eines einzelnen Fertigungseintrags
gleichmäßigen Materialeinsatz voraus. Tatsächliche abweichende Entnahmen,
Stornos, parallele Buchungen, Kostenverfahren und Chargenwechsel innerhalb eines
Eintrags müssen in einem realen System gesondert behandelt werden. Das Beispiel
prüft keine ERPNext-Installation und ersetzt keine Bestandsprüfung.

[Individuelle Software unverbindlich anfragen](https://anesda-nord.de/projektanfrage?thema=software&utm_source=maschinenmeldungen-lernen&utm_medium=lernwerkzeug&utm_campaign=produktionssoftware&utm_content=demontage-zuordnung)
 · [Rechte und Herkunft](../NOTICE.md)

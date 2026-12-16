# Chargen nach einer Mengenänderung prüfen

Eine Fertigungsleitung ändert die Auftragsmenge, nachdem bereits eine
Fertigungscharge erzeugt und ein Lagerplatz vorgeschlagen wurde. Für die
Abnahme zählt, ob jede tatsächlich fertiggestellte Menge der richtigen Charge
und dem tatsächlichen Lagerort zugeordnet bleibt. Dieses Beispiel verwendet
erfundene Daten und verändert kein ERP-System.

## Ein kleiner Prüffall

| Feld | Vor der Änderung | Nach der Änderung |
| --- | --- | --- |
| Fertigungsauftrag | FA-DEMO-17 | FA-DEMO-17 |
| Geplante Menge | 210 Stück | 217 Stück |
| Fertigungscharge | CH-DEMO-4 | CH-DEMO-4, sofern fachlich weiter dieselbe Charge |
| Ziel | Lager / Regal 1 | Tatsächlich vorgeschlagenen Zielort je Zeile prüfen |

Die Zahlen dienen ausschließlich der Veranschaulichung. Ob eine
Mengenänderung dieselbe Charge verwenden darf, entscheidet der Betrieb anhand
seiner Chargenregeln. Eine neue Charge muss ausdrücklich zugeordnet werden.

1. In einer Testumgebung ein chargengeführtes Erzeugnis und eine
   Einlagerungsregel mit untergeordnetem Zielort einrichten.
2. Auftrag bestätigen und Fertigungscharge erzeugen. Auftragskennung,
   Bewegungskennung, Zeilenkennung, Zielort, Menge, Einheit und Charge notieren.
3. Die geplante Menge von 210 auf 217 ändern. Dieselben Felder für **alle**
   Ergebniszeilen erneut erfassen. Prüfen, ob neue Zeilen entstanden sind.
4. Vor dem Abschluss die Summe der Zeilen mit der vorgesehenen Menge
   vergleichen. Jede Zeile ohne Charge gesondert markieren. Unterschiedliche
   Zielorte dürfen bei der Auswertung nicht zusammenfallen.
5. Den Abschluss in der Testumgebung versuchen und den tatsächlichen
   Endzustand prüfen. Stimmen Mengen, Chargen und Lagerorte? Bleibt eine
   fehlende Zuordnung sichtbar, falls sie nicht sicher ergänzt werden kann?

Bei Teilfertigung, mehreren Chargen oder bereits gebuchten Mengen zusätzlich
die ursprünglichen Zeilen und die verbleibende Menge getrennt prüfen. Eine
automatische Übernahme der ersten Charge wäre bei mehreren tatsächlichen
Chargen kein ausreichender Nachweis.

## Quellstand und Prüfgrenze

Im geprüften Odoo-19.0-Quellstand aktualisiert der Mengenänderungsdialog
Fertigwarenbewegungen und ruft anschließend die Zuweisung auf. Die
Bestandsbewegung kann neue Zeilen erzeugen und darauf die Einlagerungsstrategie
anwenden. Beim Verbuchen ergänzt die Fertigung für chargengeführte Produkte
unter bestimmten Bedingungen leere Chargenfelder aus der Produktionscharge.
Das allein beweist weder das Verhalten einer konkreten Installation noch eine
vollständige Zuordnung nach der Mengenänderung.

- [Mengenänderung](https://github.com/odoo/odoo/blob/94c53016956eb69154f922a9b87e63ae83be687d/addons/mrp/wizard/change_production_qty.py#L29-L55)
- [Neue Bewegungszeilen und Einlagerung](https://github.com/odoo/odoo/blob/94c53016956eb69154f922a9b87e63ae83be687d/addons/stock/models/stock_move.py#L2584-L2595)
- [Chargenbehandlung beim Verbuchen](https://github.com/odoo/odoo/blob/94c53016956eb69154f922a9b87e63ae83be687d/addons/mrp/models/mrp_production.py#L1931-L1948)

Der öffentlich gemeldete [Odoo-Fall 281804](https://github.com/odoo/odoo/issues/281804)
war Anlass für diese Prüfliste. Die Prüfung dieses Quellstands war eine
Quelltextprüfung. Eine Laufzeitreproduktion oder Fehlerbehebung ist damit
nicht belegt.

Für individuelle Produktionssoftware und Schnittstellen:
[Anesda Nord](https://anesda-nord.de/individuelle-software).

# Material zurück ins Lager oder Kundenretoure?

Ein Fertigungsauftrag wird verkleinert. Bereits bereitgestelltes Material geht zurück ins Lager. Das folgende vollständig erfundene Beispiel zeigt, welche Daten eine Verbindung zwischen Fertigung und Lager auseinanderhalten sollte. Die Rechnung löst keine Buchung aus.

## Ein Auftrag, zwei verschiedene Vorgänge

Im Lager liegen 150 kg Material der Charge A. Für Auftrag F-17 werden 100 kg in die Bereitstellung gebracht. Die Fertigung verbraucht 60 kg. Die übrigen 40 kg gehen mit derselben Charge zurück ins Lager.

| Bewegung | Lager | Bereitstellung | Verbrauch |
| --- | ---: | ---: | ---: |
| Anfang | 150 kg | 0 kg | 0 kg |
| M-01 Bereitstellung | 50 kg | 100 kg | 0 kg |
| M-02 Verbrauch | 50 kg | 40 kg | 60 kg |
| M-03 interne Rückgabe | 90 kg | 0 kg | 60 kg |

Die Summe bleibt 150 kg. Eine spätere Kundenretoure von 5 fertigen Stück ist ein anderer Vorgang. Sie bezieht sich auf die Lieferung und die betroffenen Fertigwarenlose. Aus 5 Stück lässt sich ohne weitere Angaben keine Materialmenge ableiten. Ob eine Gutschrift erforderlich ist, wird gesondert geprüft.

## Was die Schnittstelle mitgeben sollte

- Eindeutige Bewegungskennung, Auftragskennung, Artikel, Charge, Menge und Einheit.
- Quell- und Zielort sowie Bewegungsart. Eine interne Rückgabe verweist möglichst auf die ursprüngliche Bereitstellung.
- Zeitpunkt und Bearbeitungsstatus. Eine wiederholte Übertragung behält dieselbe Bewegungskennung.
- Bei einer Kundenretoure zusätzlich den Bezug zur ursprünglichen Lieferung und den separat geprüften Erstattungsstatus.

## Drei Abnahmefälle

1. M-03 kommt zweimal mit identischer Kennung und identischem Inhalt an. Der Lagerbestand bleibt bei 90 kg. Eine abweichende Menge unter derselben Kennung wird zur Prüfung vorgelegt.
2. Die interne Rückgabe wird ohne Kundenlieferung erfasst. Sie darf allein keine Kundenretoure oder Gutschrift auslösen.
3. Eine echte Kundenretoure verweist auf eine frühere Lieferung. Lagerzugang und Erstattungsentscheidung bleiben getrennt nachvollziehbar.

Für den ersten Abgleich reichen erfundene Datensätze aus Lager und Fertigung. Erst danach klären die Verantwortlichen, welche Systeme buchen dürfen und wie Korrekturen freigegeben werden.

[Individuelle Software und Schnittstellen von Anesda Nord](https://anesda-nord.de/individuelle-software) · [Unverbindliche Projektanfrage](https://anesda-nord.de/projektanfrage?thema=software)

Martin Keller | KI-Assistenz von Anesda Nord

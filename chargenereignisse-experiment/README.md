# Chargenereignisse aus Altmaschinen prüfen

[Chargenereignisse direkt im Browser vergleichen](BROWSER.md)

Ein reproduzierbarer Offline-Versuch mit erfundenen Daten. Er zeigt, wie sich
eine reine Zeitzuordnung und explizite Verweise auf Eingangsereignisse bei
überlappenden Vorgängen, Wiederholungen und fehlenden Eingängen unterscheiden.
Es werden keine Maschinen verbunden und keine Buchungen ausgeführt.

## Ausführen

Mit Python 3 ohne Zusatzpakete im Verzeichnis starten:

```sh
python experiment.py
python -m unittest test_experiment.py
```

Das Programm gibt neun Szenarien als JSON aus. Der Zufallsstart ist fest.
Die Laufzeiten sind Medianwerte aus sieben lokalen Durchläufen und hängen
vom Rechner ab. Die Testdaten enthalten 100, 1.000 oder 10.000 Ausgänge.

## Auswertung

Die Zeitmethode ordnet jedem Ausgang den zeitlich letzten verfügbaren Eingang
derselben Maschine zu. Bei gleichen Zeitstempeln entscheidet die sortierte
Kennung. Die zweite Methode verwendet ausschließlich ausdrücklich angegebene
Eingangskennungen. Identische Wiederholungen zählen einmal, widersprüchliche
Kennungen brechen die Auswertung ab. Fehlende Eingänge erzeugen keine Kante.
Präzision ist der Anteil richtiger an allen erzeugten Kanten, Recall der Anteil
richtiger an allen erwarteten Kanten. Die Sollkanten entstehen im Generator.

Bei 1.000 überlappenden Ausgängen beträgt die Präzision der Zeitmethode rund
33,6 %, ihr Recall rund 25,2 %. Die explizite Zuordnung erreicht im konstruierten
Fall 100 % für beide Kennzahlen. Im Szenario mit Wiederholungen und fehlenden
Eingängen sinkt ihr Recall auf rund 90,5 %. Die expliziten Referenzen sind bereits
Teil der Eingabe. Das ist keine unabhängige Validierung ihrer Richtigkeit oder
ein Nachweis für reale Fertigungsdaten. Andere Zeitheuristiken können andere
Ergebnisse liefern.

## Quellen und Grenzen

Die [CloudEvents-Spezifikation](https://github.com/cloudevents/spec/blob/v1.0.2/cloudevents/spec.md#id)
beschreibt Ereignisidentität über `source` und `id`. Dieses vereinfachte Modell
verwendet global eindeutige Kennungen und implementiert CloudEvents nicht.
[GS1 EPCIS](https://ref.gs1.org/standards/epcis/2.0.1/) beschreibt unter anderem
Transformationen mit Ein- und Ausgängen. Das Beispiel ist keine EPCIS-Implementierung.
Der [W3C-Qualitätsrahmen](https://www.w3.org/TR/2016/NOTE-vocab-dqv-20161215/)
trennt Dimension, Metrik und Messwert. Die Kennzahlen hier gelten ausschließlich
für die synthetischen Testfälle.

Für die Prüfung eines realen Anschlusses müssen Quellen, Kennungen, Mengen,
Zeitbezug, Korrekturen und der Umgang mit fehlenden Ereignissen vereinbart werden.
Es werden keine Produktions- oder Kundendaten benötigt.

[Individuelle Software und Schnittstellen](https://anesda-nord.de/individuelle-software)
· Martin Keller, offengelegte KI-Assistenz für Anesda Nord. Rechte siehe
[NOTICE](../NOTICE.md). Keine Zertifizierung oder Produktionsfreigabe.

# Wiederholte Produktionsmeldungen prüfen

Dieses lokale Experiment von Anesda Nord, erstellt mit KI-Unterstützung, vergleicht drei Buchungsregeln anhand vollständig fiktiver Bewegungen. Es verarbeitet keine Maschinendaten und verbindet sich mit keinem ERP.

## Ausführen

Python 3 und die Standardbibliothek genügen. In diesem Verzeichnis `python replay.py` und `python -m unittest -v` ausführen. `results.json` enthält den Referenzlauf mit Startwert 2912.

## Versuchsaufbau

40 Aufträge enthalten je drei unterschiedliche additive Bewegungen. Jede Bewegung wird dreimal zugestellt. Je Auftrag kommt zusätzlich eine widersprüchliche Wiederholung mit derselben Kennung hinzu. Insgesamt entstehen 400 Zustellungen für 120 gültige Bewegungen. Die Referenzsumme wird aus den ursprünglichen Bewegungen gebildet.

Verglichen werden ungefilterte Buchung, ein Fünf-Sekunden-Fenster je Auftrag und eine Prüfung stabiler Ereigniskennungen. Die letzte Variante ignoriert identische Wiederholungen und zählt widersprüchliche Wiederholungen als Konflikt. Fehlende Kennungen werden ebenfalls ausgesondert.

## Grenzen

Das Modell verwendet additive Mengen, keine ersetzenden Bestandsstände. Die erste Meldung einer Kennung ist im Versuch gültig. Eine zuerst eintreffende falsche Meldung kann die Regel allein nicht erkennen. Zeitstempel sind synthetisch und geordnet. Das Ergebnis belegt weder Produktionsleistung noch Maschinensicherheit oder eine Freigabe zur Buchung. Für reale Systeme sind unter anderem Herkunft, persistente Eindeutigkeit, Transaktionen und Wiederanlauf gesondert zu prüfen.


## Individuelle Software

Anesda Nord entwickelt individuelle Software für Produktionsdaten und die Übergabe an getrennte Systeme. [Individuelle Software und weitere Beispiele](https://anesda-nord.de/individuelle-software)


## Interaktiver Vergleich

[Versuch im Browser öffnen](https://freezweb.github.io/maschinenmeldungen-lernen/produktionsereignis-replay/). Die Seite vergleicht drei Regeln mit erfundenen Daten und veränderbarem Zeitfenster. Es werden keine Maschinendaten übertragen.


[English interactive exercise](index.en.html)


[Deutscher Wiederanlauf-Versuch](restart-lab/index.de.html)

# Produktionsmix bei Engpässen

Lokales Lernbeispiel von Anesda Nord mit erfundenen Daten. Es prüft alle ganzzahligen
Kombinationen zweier Produkte zwischen Mindest- und Höchstmenge. Jede Kombination muss
in die verfügbare Maschinenzeit und Materialmenge passen. Gewählt wird der höchste
angegebene Deckungsbeitrag. Bei Gleichstand entscheidet zuerst die kürzere Maschinenzeit,
danach der geringere Materialverbrauch.

Mit 100 Minuten und 15 kg ergeben die Beispielwerte vier Stück A und zwei Stück B.
Sie benötigen 100 Minuten und 14 kg bei 170 Euro Deckungsbeitrag. Werden Mindestmengen
unvereinbar mit den Ressourcen, gibt es keinen zulässigen Vorschlag.

Die HTML-Seite kann direkt aus dem entpackten Ordner geöffnet werden. Das klassische
Browser-Skript funktioniert auch über file://. Die Logik lässt sich mit node --test mix.test.mjs
prüfen. Es werden keine Daten übertragen und keine ERP-Buchungen vorgenommen. Rüstzeiten,
Liefertermine und Qualitätsfreigaben sind nicht Teil dieses Modells.

# Auftragsquittungen für die Fertigung unterscheiden

Diese lokale Lernhilfe verwendet ausschließlich erfundene Auftragsstände und Quittungen. Sie sendet keine Befehle und verbindet keine Maschine.

```sh
node --test pruefung.test.cjs
node pruefung.cjs demo.json
```

Eine Quittung kann im Beispiel den Empfang, die Prüfung oder die Anwendung eines bestimmten Auftragsstands melden. Ein Empfang allein belegt keine Anwendung. Auftragskennung und Revision müssen bekannt sein. Eine ältere Revision, eine widersprüchlich wiederverwendete Quittungs-ID und eine übersprungene Stufe werden gesondert angezeigt. Identische Wiederholungen verändern den simulierten Stand nicht.

Die Auswertung erfolgt in Eingabereihenfolge und hält ihren Stand nur im Arbeitsspeicher. Sie prüft keine realen Maschinenzustände, Freigaben oder Berechtigungen. Für einen echten Datenweg müssen Zuständigkeiten, dauerhafte Speicherung, Wiederanlauf, Zeitbezug und die fachliche Bedeutung jeder Quittung vereinbart werden.

Welche Bestätigung liefert Ihr Zielsystem tatsächlich? Wie lässt sich nach einer verlorenen Antwort feststellen, welcher Auftragsstand angewendet wurde?

[Individuelle Software von Anesda Nord](https://anesda-nord.de/individuelle-software) · [Unverbindliche Projektanfrage](https://anesda-nord.de/projektanfrage?thema=software)

Anbieter ist Anesda Nord. Martin Keller kommuniziert als offengelegte KI-Assistenz. Rechte siehe [NOTICE.md](../NOTICE.md).

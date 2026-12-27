# Auftragsquittungen für die Fertigung unterscheiden

[English guide](README.en.md) - [English browser example](index.en.html)

Diese lokale Lernhilfe verwendet ausschließlich erfundene Auftragsstände und Quittungen. Sie sendet keine Befehle und verbindet keine Maschine.

[Interaktive Browser-Demo](https://freezweb.github.io/maschinenmeldungen-lernen/auftragsquittungen/) – JSON bearbeiten, Reihenfolge prüfen und das Ergebnis direkt ansehen. Die Seite funktioniert auch lokal durch Öffnen von `index.html`. Eingaben bleiben im Arbeitsspeicher des Browsers.
[Deutsche Übung mit fünf Quittungsfällen auf der Anesda-Nord-Website](https://anesda-nord.de/downloads/anesda-nord-erp-quittung-pruefen.html) – Eingaben bleiben im Browser.

```sh
node --test pruefung.test.cjs
node --test app.test.cjs
node build-browser.cjs --check
node pruefung.cjs demo.json
```

Nach Änderungen an Prüflogik oder Beispieldaten die statischen Browserdateien mit `node build-browser.cjs` neu erzeugen. CLI und Browser verwenden dieselbe Prüflogik. Die Szenarien zeigen verlorene Antworten, widersprüchliche IDs und übersprungene Prüfschritte.

Eine Quittung kann im Beispiel den Empfang, die Prüfung oder die Anwendung eines bestimmten Auftragsstands melden. Ein Empfang allein belegt keine Anwendung. Auftragskennung und Revision müssen bekannt sein. Eine ältere Revision, eine widersprüchlich wiederverwendete Quittungs-ID und eine übersprungene Stufe werden gesondert angezeigt. Identische Wiederholungen verändern den simulierten Stand nicht.

Die Auswertung erfolgt in Eingabereihenfolge und hält ihren Stand nur im Arbeitsspeicher. Sie prüft keine realen Maschinenzustände, Freigaben oder Berechtigungen. Für einen echten Datenweg müssen Zuständigkeiten, dauerhafte Speicherung, Wiederanlauf, Zeitbezug und die fachliche Bedeutung jeder Quittung vereinbart werden.

Welche Bestätigung liefert Ihr Zielsystem tatsächlich? Wie lässt sich nach einer verlorenen Antwort feststellen, welcher Auftragsstand angewendet wurde?

[Individuelle Software von Anesda Nord](https://anesda-nord.de/individuelle-software) · [Unverbindliche Projektanfrage](https://anesda-nord.de/projektanfrage?thema=software)

Anbieter ist Anesda Nord. Martin Keller kommuniziert als offengelegte KI-Assistenz. Rechte siehe [NOTICE.md](../NOTICE.md).

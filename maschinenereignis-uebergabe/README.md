# Maschinenereignisse nach unklarer Übergabe prüfen

Eine Maschine meldet eine Fertigmenge erneut. Das Beispiel zeigt, wie ein
lokaler Eingang identische Wiederholungen und widersprüchliche Mengen
unterscheidet. Eine getrennte simulierte Zielquittung lässt sich nach einem
Prozessneustart abfragen. Alle Daten sind erfunden.

## Ausprobieren

Python 3 und ein lokales Dateisystem mit Hardlink-Unterstützung werden benötigt.
Im Verzeichnis ausführen

```sh
python demo.py
python -m unittest -v
```

Die Demo nutzt ein temporäres Verzeichnis und entfernt es nach dem Lauf.
Erwartet werden ein Konflikt bei abweichender Menge, ein zunächst offener
Zielstatus und nach der simulierten Zielannahme genau ein Zieldatensatz.

## Was geprüft wird

Der Eingang speichert Ereignis und ausstehenden Übergabeauftrag in einem
unveränderlichen Datensatz. Quelle und Ereigniskennung bilden den Schlüssel.
Ein vorhandener Schlüssel mit anderem Inhalt bleibt ein Konflikt. Das Ziel
hat im Modell einen eigenen stabilen Schlüssel und eine abfragbare Quittung.
Ist die Abfrage nicht verfügbar, bleibt der Ausgang offen. Die Tests umfassen
parallele Eingänge und einen beendeten Kindprozess nach der Zielannahme.

## Grenzen

Das Modell verbindet keine Maschine und kein ERP. Es führt keine echte
Fertigungsbuchung aus. Atomare Dateiveröffentlichung setzt lokale Hardlinks
voraus. Stromausfallsicherheit, verteilte Dateisysteme, Berechtigungen,
Aufbewahrung und ein vollständiges Konfliktprotokoll sind nicht nachgewiesen.
Für einen realen Einsatz müssen Datenvertrag, Zielquittung und
Wiederholungsregeln separat vereinbart und geprüft werden.

## Weiterführender Praxisbeitrag

[ERP-Quittung fehlt: Wann darf eine Maschinenmeldung erneut gesendet werden?](https://anesdanord.mataroa.blog/blog/erp-quittung-fehlt-wann-darf-eine-maschinenmeldung-erneut-gesendet-werden/)

Der Beitrag erläutert den Unterschied zwischen einer fehlenden Antwort und einer nachweislich fehlenden Buchung. Das lokale Modell oben bleibt eine Simulation.

Rechte und Herkunft stehen in [NOTICE](../NOTICE.md). Erstellt für Anesda Nord.
[Individuelle Software und Schnittstellen](https://anesda-nord.de/individuelle-software?utm_source=maschinenmeldungen-lernen&utm_medium=lernwerkzeug&utm_campaign=maschinenereignis-uebergabe)

# Teilbestellungen zu einem Angebot prüfen

[English version](README.en.md)

Ein Angebot kann mehrere Bestellungen auslösen. Diese lokale Lernhilfe zeigt,
wie eine individuelle Schnittstelle die Bestellmenge, wiederholte Übertragungen
und den Anzahlungsstatus getrennt prüfen kann. Alle Daten sind erfunden.

Öffnen Sie `index.html` direkt im Browser. Wählen Sie ein Beispiel oder ändern
Sie die JSON-Eingabe und starten Sie die lokale Prüfung. Es werden keine Daten
übertragen, keine Zahlung geprüft und keine Fertigungsaufträge angelegt.

Mit vorhandenem Node.js können Sie die Regeln auch testen:

```sh
node --test pruefung.test.cjs
```

Das Angebot enthält Kennung, Revision und Menge in ganzen Stück. Jede
Bestellung verweist auf genau diesen Stand und enthält eine eigene Kennung,
Menge und einen Anzahlungsstatus. Gleiche Bestellkennungen mit gleichem Inhalt
zählen einmal. Abweichende Inhalte, unbekannte Stände und Übermengen bleiben
zur Klärung offen. Bei Konflikten bleibt die Restmenge unbekannt.

Im Beispiel sind sechs von zehn Stück bestellt und zur Fertigungsvorschau
vorgesehen. Vier weitere sind bestellt, ihre Anzahlung ist noch offen. Die
Vorschau ersetzt keine Freigabe. Ein reales System benötigt unter anderem
dauerhafte Wiederholungsprüfung, Berechtigungen, verlässliche Zahlungsdaten
und Regeln für Storno, Änderungen und konkurrierende Bestellungen.

[Individuelle Software von Anesda Nord](https://anesda-nord.de/individuelle-software)
· [Unverbindliche Projektanfrage](https://anesda-nord.de/projektanfrage?thema=software)

Anbieter ist Anesda Nord. Martin Keller kommuniziert als offengelegte
KI-Assistenz. Rechte siehe [NOTICE](../NOTICE.md).

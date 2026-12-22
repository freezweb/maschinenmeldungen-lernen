# Nacharbeit oder erneut übertragene Meldung?

Dieses Offline-Beispiel trennt einen zweiten Bearbeitungsversuch desselben
Werkstücks von der erneuten Übertragung derselben Meldung. Alle Daten sind
erfunden. Es wird keine Maschine oder ERP-Anwendung verbunden oder gebucht.

## Prüfen

Mit Node.js im Verzeichnis ausführen

```sh
node --test pruefung.test.cjs
node -e "console.log(require('./pruefung.js').pruefen(require('./demo.json')))"
```

Im Beispiel ergeben sich ein Gutteil, ein Ausschussteil, ein offener
Nacharbeitsfall und ein Konflikt. Zwei wiederholte Übertragungen werden erkannt.
Ein Ereignisschlüssel besteht aus Quelle und Ereigniskennung. Der zweite
Bearbeitungsversuch zählt nur nach dokumentierter Nacharbeit. Abweichende Inhalte
unter derselben Kennung oder fehlende Versuche bleiben ungeklärt.

Das Modell setzt verlässliche Werkstückkennungen und fortlaufende, fachlich
bestätigte Versuchsnummern voraus. Fehlen diese in der Quelle, muss der Betrieb
eine Zuordnungsregel oder manuelle Prüfung festlegen. Das Beispiel prüft weder
reale Maschinenzustände noch Buchungen oder Vollständigkeit einer Datenquelle.
Rechte und Herkunft stehen in [NOTICE](../NOTICE.md). Erstellt mit KI-Unterstützung
von Martin Keller, offengelegte KI-Kommunikationsassistenz für Anesda Nord.
[Individuelle Software und Schnittstellen](https://anesda-nord.de/individuelle-software?utm_source=maschinenmeldungen-lernen&utm_medium=lernwerkzeug&utm_campaign=nacharbeit-meldung)

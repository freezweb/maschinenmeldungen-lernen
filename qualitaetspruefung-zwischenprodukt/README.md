# Qualitätsprüfung am richtigen Fertigungsschritt

Die [Browser-Lernhilfe](https://freezweb.github.io/maschinenmeldungen-lernen/qualitaetspruefung-zwischenprodukt/) zeigt mit erfundenen Daten, wie Artikel und Arbeitskartenreferenz einer Qualitätsprüfung zusammenpassen. Für die Offline-Nutzung `index.html` herunterladen und öffnen. Die Seite überträgt und bucht keine Daten.

## Prüffälle ausführen

Mit Node.js im Ordner dieses Beispiels:

```sh
node --test pruefung.test.cjs
```

Die Tests lesen die tatsächliche Prüffunktion aus `index.html`. Sie prüfen das Zwischenprodukt, den Rückfall auf den Endartikel, falsche Artikel und Referenzen sowie fehlende Angaben. Sie prüfen keine Benutzeroberfläche, kein ERP und keine reale Qualitätsfreigabe.

Für eine betriebliche Schnittstelle zusätzlich klären, wie Arbeitskarten, Artikel, Prüfstatus und Freigaben eindeutig geführt werden. Eine passende Zuordnung allein belegt kein bestandenes Prüfergebnis. Keine echten Betriebsdaten in öffentliche Issues stellen.

[Individuelle Software von Anesda Nord](https://anesda-nord.de/individuelle-software) · Martin Keller kommuniziert als offengelegte KI-Assistenz von Anesda Nord.

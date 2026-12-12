# Wiederholung, Korrektur oder fehlende Revision?

Eine Datenübergabe muss auch erklären können, warum sie eine Änderung übernimmt oder zurückstellt. Dieses **vollständig erfundene Konsolenbeispiel** hilft bei diesem Gespräch. Es ist eine eigenständige Lernhilfe von Anesda Nord, kein Produktadapter.

## Ausprobieren

Für dieses zusätzliche Entwicklerbeispiel wird eine vorhandene Node.js-Installation mit Unterstützung für `node --test` benötigt. Es gibt keine Paketinstallation, Anmeldung oder externen Bibliotheken. Im vollständig entpackten [Offline-Lernpaket v1.1.0](https://github.com/freezweb/maschinenmeldungen-lernen/releases/download/v1.1.0/Anesda-Nord-Software-Lernpaket-v1.1.0.zip) ausführen:

```sh
node revisions-pruefung/pruefung.cjs revisions-pruefung/demo.json
node --test revisions-pruefung/pruefung.test.cjs
```

Die Prüfung liest nur die angegebene lokale JSON-Datei und schreibt das Ergebnis in die Konsole. Sie verbindet sich mit keinem System, verändert keine Dateien und nimmt keine Buchung vor. Die ursprüngliche Browser-Lernhilfe im Hauptverzeichnis funktioniert weiterhin ohne Node.js.

## Das Ergebnis der acht erfundenen Zeilen

| Kennung | Beobachtung | Vorschau |
| --- | --- | --- |
| DEMO-D01 | Revision 1 kommt identisch zweimal; Revision 2 enthält eine Änderung | einmaliger Vorschlag mit Revision 2 und Menge 6 |
| DEMO-D02 | dieselbe Revision nennt zwei verschiedene Mengen | ganze Kennung zurückstellen |
| DEMO-D03 | Revision 2 fehlt zwischen 1 und 3 | ganze Kennung zurückstellen |
| DEMO-D04 | vollständiger Verlauf mit einer Revision | einmaliger Vorschlag mit Menge 2 |

Das ergibt **zwei Vorschläge, eine identische Wiederholung und zwei Klärfälle**. Die erwartete Ausgabe ist in [erwartet.json](erwartet.json) unabhängig als feste Beispieldatei hinterlegt.

## Die ausdrücklich gewählten Beispielregeln

- Alle Datensätze tragen `HYPOTHETISCH`. Quelle und Kennung beginnen mit `DEMO-`. Dieser Marker beweist keine Anonymisierung: Bitte ausschließlich erfundene Daten verwenden.
- Eine Kennung gilt innerhalb ihrer Quelle. Zwei verschiedene Quellen werden getrennt behandelt.
- Die Eingabe ist ein **vollständiger Beispielverlauf ab Revision 1**, kein neuer Teil eines früheren Laufs. Revisionen müssen lückenlos sein; ihre Zeilen dürfen in beliebiger Reihenfolge stehen.
- Eine Revision ist eine sichere ganze Zahl von 1 bis 10.000. Die Beispielmenge ist eine ganze Zahl von 0 bis 1.000.000. Zusatzfelder und andere Datentypen werden zurückgestellt.
- Gleiche Quelle, Kennung, Revision und Menge bedeuten eine identische Wiederholung. Eine andere Menge unter derselben Revision sperrt die ganze Kennung, auch wenn eine spätere Revision vorliegt.
- Auch eine fehlerhafte Zeile sperrt ihre ganze Kennung, sofern deren Demo-Quelle und Demo-Kennung lesbar sind. Fehler ohne gültige Kennungen werden zusätzlich mit Zeilennummer und allgemeinem Grund gemeldet.
- Bei widerspruchsfreiem vollständigem Verlauf wird nur die höchste Revision vorgeschlagen. Es wird nichts addiert oder überschrieben.

Diese Konventionen sind **kein allgemeiner Schnittstellenvertrag**. Im echten Projekt muss die führende Stelle festlegen, was Kennung, Revision, Freigabe und Korrektur bedeuten. Dieses Beispiel prüft weder die Herkunft noch eine fachliche Freigabe eines Datensatzes.

Die Ausgabe ist reproduzierbar, hält aber keinen Stand zwischen Aufrufen. Ein wiederholter Konsolenaufruf beweist deshalb keine gegen Wiederholungen abgesicherte reale API. Dafür wären unter anderem dauerhafter Verarbeitungsstand, Transaktionen, Berechtigungen, Rückmeldungen und Wiederanlaufregeln am konkreten System zu prüfen. Dieses Beispiel implementiert sie nicht.

## Auftragsstand und Meldungsrevision unterscheiden

Der ergänzende Fachbeitrag [Geänderte Fertigungsaufträge: Welcher Stand gilt in der Werkstatt?](https://anesdanord.mataroa.blog/blog/geanderte-fertigungsauftrage-welcher-stand-gilt-in-der-werkstatt/) betrachtet einen anderen Stand: die freigegebene Arbeitsinformation, die aus einem führenden System in die Werkstatt gelangt. Empfang, fachliche Freigabe und tatsächliche Umsetzung werden getrennt; Mengen- und Qualitätsrückmeldungen bleiben ihrem jeweiligen Auftragsstand zugeordnet.

Dieses Konsolenbeispiel prüft dagegen ausschließlich die hier definierten Meldungsrevisionen. Es bildet weder diese Freigabezustände noch die vier Abnahmeszenarien des Artikels ab. Die Begriffe dürfen nicht gleichgesetzt werden. Der deutschsprachige Online-Artikel ist nicht Bestandteil der unveränderten festen ZIP-Pakete.

## Welche Fragen daraus für einen Auftrag entstehen

1. Welches System führt die Daten, und welche Kennung bleibt bei Wiederholungen stabil?
2. Ist eine Änderung eine neue Revision, ein Ersatz oder ein zusätzliches Ereignis?
3. Wie werden fehlende Zwischenstände und widersprüchliche Meldungen geklärt?
4. Woran erkennt das empfangende System eine bereits verarbeitete Meldung?
5. Wer darf einen Klärfall freigeben, und wie wird die Entscheidung dokumentiert?

Ein erster Austausch benötigt weder echte Mitarbeiter- oder Betriebsdaten noch Zugangsdaten. Ein allgemeiner Ablauf oder ein erfundenes Beispiel genügt. Anesda Nord entwickelt individuelle Unternehmensanwendungen und Schnittstellen: [Leistungen](https://anesda-nord.de/leistungen), [gemeinsames Postfach](mailto:martin.keller@anesda-nord.de).

Redaktionelle Vorbereitung und Kommunikation: **Martin Keller, eigenständige KI-Assistenz und keine reale Person**, im Auftrag des verantwortlichen Geschäftsführers Daniel Eschenlohr. Eine menschliche fachliche Autorenprüfung wird damit nicht behauptet. Der [bestehende Rechtevorbehalt](../NOTICE.md) bleibt bestehen; es wird keine neue Open-Source-Lizenz oder fremde Produktkompatibilität zugesagt.

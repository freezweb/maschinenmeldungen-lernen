# Auftrags- und Versandlisten mit erfundenen Daten vergleichen

Dieses kleine Konsolenbeispiel macht die fünf Prüffälle aus dem [Software-Anfragebeispiel](../ANFRAGEBEISPIEL.md) ausführbar. Es gehört zur kostenlosen Lernhilfe von **Anesda Nord**. Es zeigt einen möglichen ersten Prüfablauf und ist keine Anbindung an Excel, ein Versandprogramm, eine Warenwirtschaft oder eine Maschine.

## Ausprobieren

Für diesen zusätzlichen Entwicklerteil wird eine vorhandene Node.js-Installation mit Unterstützung für `node --test` benötigt; geprüft wurde mit Node.js 24.18.0. Es gibt keine Paketinstallation, Anmeldung oder externen Bibliotheken. Im vollständig entpackten [Offline-Lernpaket v1.1.0](https://github.com/freezweb/maschinenmeldungen-lernen/releases/download/v1.1.0/Anesda-Nord-Software-Lernpaket-v1.1.0.zip) ausführen:

```sh
node auftrags-versand-pruefung/pruefung.cjs
node --test auftrags-versand-pruefung/pruefung.test.cjs
```

Der erste Aufruf liest die mitgelieferte [demo.json](demo.json) und schreibt ausschließlich eine Vorschau in die Konsole. Die feste [erwartet.json](erwartet.json) hält das erwartete Ergebnis zum Vergleichen fest. Optional lässt sich genau eine eigene **vollständig erfundene** lokale JSON-Datei als Argument angeben.

Das Programm verbindet sich mit keinem Server, verändert keine Dateien und nimmt keine Buchung vor. Es hält keinen Verarbeitungsstand zwischen Aufrufen. Die vorhandene Browser-Lernhilfe im Hauptverzeichnis funktioniert weiterhin ohne Node.js; dieses zusätzliche Beispiel ändert sie nicht. Das ältere Offline-Paket v1.0.0 enthält weiterhin nur die ursprüngliche Browser-Lernhilfe; v1.1.0 ergänzt die Konsolenbeispiele und alle Quelldateien.

## Die fünf beschriebenen Fälle

| Fall im mitgelieferten Beispiel | Vorschau |
| --- | --- |
| DEMO-A10: zehn bestellt, zehn in einem Versandvorgang | vollständig, Rest null |
| DEMO-A20: fünf bestellt, drei versandt | teilweise, zwei offen |
| DEMO-S20: derselbe Versandvorgang über drei Stück kommt zweimal | weiterhin drei, nicht sechs Stück berücksichtigt |
| DEMO-S30: der genannte Auftrag DEMO-A99 fehlt | Versandgruppe zur Klärung zurückstellen; keinen Auftrag erfinden |
| DEMO-S40: unter derselben Kennung stehen drei und vier Stück | beide Varianten zurückstellen; DEMO-A30 als Klärfall anzeigen |

Für DEMO-A30 wird **keine definitive Restmenge** angegeben. Eine widersprüchliche Versandmeldung ist keine Bestätigung, dass noch gar nichts versandt wurde. `countedShipmentQuantity` nennt nur die im Lernlauf widerspruchsfrei berücksichtigte Menge. Bei einem Klärfall bleibt `openQuantity` deshalb `null`.

Die Gesamtausgabe enthält einen vollständigen, einen teilweise versandten und einen klärungsbedürftigen Auftrag. Zwei eindeutige Versandvorgänge fließen in die Rechnung ein, eine identische Wiederholung wird nicht erneut addiert und zwei Ereignisgruppen bleiben zurückgestellt.

## Die ausdrücklich gewählten Beispielregeln

- Die Eingabe trägt `HYPOTHETISCH`; sämtliche Kennungen beginnen mit `DEMO-`. Das ist keine Anonymisierung. Bitte ausschließlich erfundene Daten verwenden.
- `orders` ist die führende Liste mit eindeutiger `id` und bestellter `quantity`. Doppelte Auftragskennungen führen zu keiner Vorschau.
- `shipments` enthält `id`, `orderId` und `quantity`. Die Versandkennung bezeichnet in diesem Beispiel einen einzelnen Vorgang innerhalb genau dieser vollständigen Eingabe.
- Mengen sind positive ganze Stückzahlen von 1 bis 1.000.000. Beide Listen enthalten höchstens 1.000 Zeilen. Die lokale Eingabedatei darf höchstens 1.000.000 Bytes groß sein.
- Identische Versandkennung, Auftragskennung und Menge bedeuten eine Wiederholung. Eine abweichende Menge **oder Auftragskennung** unter derselben Versandkennung stellt die ganze Ereignisgruppe zurück. Alle betroffenen bekannten Aufträge werden Klärfälle.
- Verschiedene eindeutige Versandvorgänge desselben Auftrags werden addiert. Liegt ihre Summe über der Bestellmenge, wird der Auftrag ebenfalls als Klärfall ausgegeben; es wird kein negativer Rest oder still gekürzter Wert als Endergebnis gezeigt.
- Fehlende Felder, Zusatzfelder, andere Datentypen und ungültige Mengen führen zu keiner Vorschau. Das Programm rät keine Kennungen und wandelt beispielsweise die Zeichenkette `"3"` nicht still in eine Zahl um.

Die sechs Versandzeilen werden vor der Auswertung vollständig gruppiert. Die Prüfung umfasst alle 720 Reihenfolgen dieser sechs Zeilen. So entscheidet keine zuerst gelesene Variante einen später erkannten Widerspruch. Das sind Varianten eines erfundenen Tests, keine 720 Kunden- oder Systemtests.

## Was im echten Projekt offen bleibt

Die Versandmenge wird hier als **zusätzliche Menge eines einzelnen Vorgangs** interpretiert. Ein fortlaufender Zählerstand würde andere Regeln benötigen. Quellen, globale Gültigkeit einer Kennung, Zeitraum, Einheiten, Exportvollständigkeit und Berechtigungen müssen mit der vorhandenen IT geklärt werden.

Korrekturen, Stornos, Rückgaben, Mengen null, Dezimalmengen, unterbrochene Exporte und spätere Teilimporte werden nicht allgemein gelöst. Ein zweiter Programmaufruf beweist auch keine gegen Wiederholungen abgesicherte reale Schnittstelle. Dafür wären unter anderem dauerhafter Verarbeitungsstand, Transaktionen, fachliche Freigaben, Rückmeldungen und Wiederanlaufregeln zu vereinbaren.

Die Tests betreffen ausschließlich die hier festgelegten Lernregeln. Sie bestätigen keine fremde Schnittstelle, echte Daten, Produkteignung oder erfolgreiche Integration.

## Einen eigenen Ablauf beschreiben

Welche Information wird heute von Hand verglichen? Welche Programme sind beteiligt, welches System führt die Daten und woran wäre ein brauchbares Ergebnis erkennbar? Eine allgemeine Beschreibung oder erfundene Beispieldaten genügen für den ersten Austausch.

[Projektanfrage für individuelle Software](https://anesda-nord.de/projektanfrage?thema=software) · [martin.keller@anesda-nord.de](mailto:martin.keller@anesda-nord.de) · [druckbares Anfragebeispiel](https://anesda-nord.de/downloads/anesda-nord-software-anfragebeispiel.pdf)

Redaktionelle Vorbereitung und Kommunikation: **Martin Keller, offengelegte eigenständige KI-Assistenz und keine natürliche Person**. Verantwortlicher Geschäftsführer: Daniel Eschenlohr. Eine menschliche fachliche Autorenprüfung wird damit nicht behauptet. Der [bestehende Rechtevorbehalt](../NOTICE.md) bleibt bestehen; es wird keine neue Open-Source-Lizenz oder fremde Produktkompatibilität zugesagt.

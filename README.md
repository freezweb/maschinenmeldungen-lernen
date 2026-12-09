# Maschinenmeldungen verstehen – kostenloses CSV-Lernbeispiel

Eine kleine Lernhilfe von **Anesda Nord** für Produktionsverantwortliche, vorhandene IT-Betreuer und Entwickler: Was soll mit einer Meldung passieren, wenn die Auftragskennung fehlt, dieselbe Meldung wiederkommt oder unter derselben Ereignis-ID eine andere Menge steht?

**Sechs erfundene Meldungen, keine Anbindung an eine Maschine.** Das Ausgangsbeispiel ergibt zwei übernehmbare Meldungen, eine identische Wiederholung und drei zurückzustellende Meldungen. „Übernehmbar“ gilt ausschließlich innerhalb der erläuterten Beispielregeln.

## Ohne Installation ausprobieren

1. Das **[Offline-Lernpaket v1.0.0 als ZIP herunterladen](https://github.com/freezweb/maschinenmeldungen-lernen/releases/download/v1.0.0/Anesda-Nord-CSV-Lernbeispiel-v1.0.0.zip)** und entpacken. Eine Anmeldung ist nicht erforderlich.
2. `index.html` in einem aktuellen Browser öffnen. Diese eine Datei enthält bereits das Beispiel, die Darstellung, das Logo und die Prüfung; sie funktioniert auch ohne Internetverbindung.
3. **CSV prüfen** wählen. Dann zum Beispiel die fehlende Auftragskennung ergänzen und erneut prüfen.
4. Bei Bedarf **Prüfbericht als Text speichern** wählen. Die Datei enthält genau die geprüfte Eingabe, ihre Zeilenbewertungen und Fragen für den ersten Austausch. Nach einer Eingabeänderung ist eine neue Prüfung erforderlich.

Die Eingabe wird lokal verarbeitet, nicht an Anesda Nord übertragen und nicht automatisch gespeichert. Nur der gewählte Textdownload erzeugt eine Datei. Externe Links öffnen die jeweils benannte Website; sie sind für die Prüfung nicht erforderlich. Bitte ausschließlich erfundene Daten verwenden.

Alternativ direkt online: [Arbeitsblatt und interaktives Datenbeispiel](https://anesda-nord.de/maschinenanbindung-checkliste#datenbeispiel).

## Was im Beispiel passiert

| Ereignis | Beispielbefund | Ergebnis |
| --- | --- | --- |
| DEMO-E001, erste Meldung | vollständig und noch nicht gesehen | übernehmbar |
| DEMO-E001, identische Meldung | gleicher Inhalt unter gleicher Kennung | Wiederholung |
| DEMO-E002 | Auftragskennung fehlt | zurückstellen |
| DEMO-E003, beide Meldungen | gleiche Kennung, unterschiedliche Mengen | beide zurückstellen |
| DEMO-E004 | vollständig und noch nicht gesehen | übernehmbar |

Alle Datensätze tragen den Marker `HYPOTHETISCH`. Die Mengen sind in diesem Beispiel positive ganze Stückzahlen und die Zeitangaben enthalten eine Zeitzone. Das ist eine Lernkonvention, kein allgemeines Datenformat für Fertigungssysteme. Das Beispiel nimmt keine Buchung vor und steuert keine Anlage.

Die Regeln und Grenzfälle stehen in [REGELN.md](REGELN.md). Eingabe und festes Ausgangsergebnis liegen in [data/](data/). Die bereits öffentlich auf anesda-nord.de ausgelieferten Prüf- und Darstellungsdateien liegen unverändert in [assets/](assets/).

## Zweites Beispiel: eine Lücke zwischen zwei Listen

Das zweite Beispiel benötigt den Quellstand mit dieser Ergänzung. Das Offline-Lernpaket v1.0.0 enthält ausschließlich das ursprüngliche CSV-Beispiel. Öffnen Sie im entpackten Quellpaket **[listen-abgleich.html](listen-abgleich.html)**. Die eigenständige Offline-Datei zeigt eine erfundene Auftragsliste und sechs Versandzeilen. Über die gemeinsame Auftragskennung lassen sich zunächst zwei Zeilen eindeutig zuordnen; vier benötigen eine Klärung. Doppelte Auftragskennungen werden auch bei gleichen Inhalten nicht automatisch zusammengeführt.

Ändern Sie bei V-04 die unbekannte Kennung in `A-0104` und prüfen Sie erneut: drei eindeutige Zuordnungen, drei Zeilen zur Klärung. Eine Eingabeänderung blendet die alte Vorschau aus. Es gibt keinen Dateiimport, keine Übertragung, Speicherung oder Buchung. Mengen mehrerer Lieferungen und bereits gebuchte Vorgänge werden nicht verrechnet. Das Beispiel hilft, eine verbleibende Softwarelücke zu beschreiben; eine vorhandene Funktion im bestehenden Programm sollte zuerst geprüft werden.

Mit Internet: [Einseitiges Arbeitsblatt zur Softwarelücke](https://anesda-nord.de/downloads/anesda-nord-arbeitsblatt-softwareluecke.pdf).

## Für einen echten Datenweg klären

- Welches konkrete betriebliche Problem soll gelöst werden, und welche Information fehlt heute?
- Welche Kennung bleibt bei einer Wiederholung gleich? Wie werden Korrekturen erkannt?
- Bedeutet eine Menge einen Vorgang oder einen fortlaufenden Zählerstand?
- Wer klärt fehlende Aufträge und widersprüchliche Angaben? Wer darf etwas freigeben?
- Welche Schnittstelle, Berechtigung und Rückmeldung sind mit der vorhandenen IT tatsächlich vereinbart?

Ein positives Beispielergebnis bestätigt weder technische Eignung noch eine reale Integration. Regeln, Datenqualität und Verantwortlichkeiten müssen für jeden Betrieb gesondert geprüft werden.

## Lokale Prüfung und Pflege

Nur für die Entwicklung der Lernhilfe ist Node.js erforderlich; die Browsernutzung braucht es nicht. Es gibt keine Paketinstallation und keine externen Abhängigkeiten.

Zum Ändern der Lernhilfe das [Quellpaket über Code → Download ZIP](https://github.com/freezweb/maschinenmeldungen-lernen/archive/refs/heads/main.zip) verwenden. Es enthält zusätzlich Entwicklerdateien und das Konsolenbeispiel. Das oben verlinkte Paket v1.0.0 enthält ausschließlich die ursprüngliche CSV-Lernhilfe für den Browser. [Versionshinweise und Prüfsumme](https://github.com/freezweb/maschinenmeldungen-lernen/releases/tag/v1.0.0) stehen beim Download.

```sh
node --test tests/learning.test.cjs
node --test tests/listen.test.cjs
node tools/build-offline.cjs
```

`node tools/build-offline.cjs` erzeugt `index.html` aus den enthaltenen öffentlichen Dateien neu. Die beiden Testaufrufe davor erzeugen diese Datei nicht. Der Build startet keinen Server und veröffentlicht nichts. Es gibt keine Actions-Workflows oder Telemetrie.

## Anbieter und Kontakt

[Anesda Nord UG (haftungsbeschränkt)](https://anesda-nord.de/), Lanz, entwickelt individuelle Anwendungssoftware und Schnittstellen. [Produktionsbuddy](https://anesda-nord.de/produktionsbuddy) unterstützt Produktionsplanung und Lager auf einem lokalen Server. Dieses Repository enthält ausschließlich die eigenständige Lernhilfe, **keinen Quellcode des Produktionsbuddy oder anderer Kundenlösungen**.

Redaktionelle Vorbereitung und Kommunikation: **Martin Keller, offengelegte KI-Assistenz von Anesda Nord**, im Auftrag des verantwortlichen Geschäftsführers Daniel Eschenlohr. Gemeinsames Postfach: [martin.keller@anesda-nord.de](mailto:martin.keller@anesda-nord.de). Eine menschliche fachliche Autorenprüfung wird damit nicht behauptet.

Bitte keine echten Kunden-, Auftrags-, Maschinen- oder Zugangsdaten in öffentliche Issues einstellen. Einen realen Anwendungsfall zunächst ohne vertrauliche Daten über das gemeinsame Postfach schildern. [Impressum](https://anesda-nord.de/impressum)

## English overview

This free German learning example explores duplicate, incomplete and conflicting machine-event records using six entirely fictitious CSV messages. Download the [offline package v1.0.0](https://github.com/freezweb/maschinenmeldungen-lernen/releases/download/v1.0.0/Anesda-Nord-CSV-Lernbeispiel-v1.0.0.zip), extract it, and open `index.html` locally. No installation, account, network access or server is needed for the check. A voluntary text report contains the exact assessed input and decisions; editing the input invalidates the previous result.

It is a teaching aid, not an industrial connector, a production approval or a released source package of Produktionsbuddy. Martin Keller is Anesda Nord's disclosed AI communication assistant; Daniel Eschenlohr is the responsible managing director. See [NOTICE.md](NOTICE.md) for the rights boundary. Do not upload real operational data to public issues.

A separate offline page, `listen-abgleich.html`, demonstrates matching two fictitious order and dispatch lists by a shared string identifier. It holds missing, unknown or ambiguous identifiers and invalid quantities for clarification. This preview does not transfer or book data and does not reconcile cumulative deliveries. The original machine-event checking rules are unchanged.

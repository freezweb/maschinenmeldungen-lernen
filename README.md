# Produktionsdaten verstehen – kostenlose Offline-Lernbeispiele

Kostenlose Beispiele für Fertigungsbetriebe mit älteren Maschinen und getrennten Systemen. Alle Beispiele verwenden erfundene Daten und führen keine produktiven Buchungen aus.

## Einstieg für Fertigungsbetriebe

Wählen Sie den Datenweg, den Sie zuerst prüfen möchten. Die Lernhilfen verwenden erfundene Daten und führen keine produktiven Buchungen aus.

| Ausgangslage | Lokal prüfen |
| --- | --- |
| Zwischen älterer Maschine und ERP fehlen Angaben | [Datenlücken-Check](https://freezweb.github.io/maschinenmeldungen-lernen/fertigungsdaten-lueckencheck/) · Prüffragen zu Auftrag, Zähler und Charge |
| Ein Fertigungsauftrag muss an die Werkstatt übergeben werden | [Auftragsübergabe](https://freezweb.github.io/maschinenmeldungen-lernen/fertigungsauftrag-uebergabe/) · Übergabeschritte mit Beispieldaten |
| Chargenzeilen müssen zwischen Systemen zusammenpassen | [Chargengenealogie CSV](https://freezweb.github.io/maschinenmeldungen-lernen/chargengenealogie-csv/) · Offline-Prüfung mit Beispieldateien |


[Individuelle Software und Schnittstellen von Anesda Nord](https://anesda-nord.de/individuelle-software) · [Fragen zu den Beispielen](https://github.com/freezweb/maschinenmeldungen-lernen/discussions/3)

[Offline-Lernpaket 1.14.0 direkt herunterladen](https://github.com/freezweb/maschinenmeldungen-lernen/releases/download/v1.14.0/Anesda-Nord-Software-Lernpaket-v1.14.0.zip)

[Geräteverfügbarkeit und Datenfrische mit OpenTelemetry prüfen](otlp-device-freshness/README.md)

[Totband und Messwertspeicherung prüfen](https://freezweb.github.io/maschinenmeldungen-lernen/totband-speicherpruefung/)

[Historian: Totband und Alarmdauer offline vergleichen](historian-alarmdauer/README.md) · [Deutsch im Browser](https://freezweb.github.io/maschinenmeldungen-lernen/historian-alarmdauer/index.html) · [English](https://freezweb.github.io/maschinenmeldungen-lernen/historian-alarmdauer/index.en.html)


[Öffentliche Fragen zu Produktionsdaten stellen](https://github.com/freezweb/maschinenmeldungen-lernen/discussions/3) – bitte nur erfundene Beispiele, keine Betriebs- oder Zugangsdaten.

[Maschinenstillstände prüfen](stillstand-pruefung/) – lokales Browserbeispiel mit erfundenen Daten.

[Maschinenzeiten vergleichen](maschinenzeit-abgleich/) – strikte Reihenfolge bei begründeten Offsetgrenzen prüfen.

[Verspätete Maschinenmeldungen und Auftragsfenster prüfen](auftragszeitfenster/README.md) – mit erfundenen Daten und lokalen Zuordnungskandidaten.


**Schnelleinstieg für Produktionsbetriebe mit älteren Maschinen**

[Welche Daten fehlen zwischen Maschine und ERP? Arbeitsblatt öffnen](https://freezweb.github.io/maschinenmeldungen-lernen/fertigungsdaten-lueckencheck/) – Auftrag, Stückzähler und Chargenrückmeldung anhand eigener Prüffragen einordnen. Das Ergebnis lässt sich lokal als Text speichern. Die Auswahl wird nicht übertragen.

[Individuelle Software und Schnittstellen von Anesda Nord](https://anesda-nord.de/individuelle-software) – für die Prüfung eines konkreten Datenwegs im Betrieb.

[Chargennachtrag nach Fertigmeldung prüfen](chargennachtrag/) – Charge, Restbestand und Wiederholungen mit erfundenen Daten. [Konsolenprüfung mit JSON](chargennachtrag/CLI.md).


[Zählerstände beim Auftragswechsel zuordnen](zaehler-auftragswechsel/) – vier lokale Browserfälle mit erfundenen Daten.

[Vom Auftrag bis zur Liefercharge im Browser](https://freezweb.github.io/maschinenmeldungen-lernen/produktion-bis-lieferung/) verbindet Auftragsübergabe, Mehrchargen-Rückmeldung und Lieferzuordnung. Alle Daten sind erfunden und bleiben lokal.

[Produktionsdaten-Prüfer auf Englisch](https://freezweb.github.io/maschinenmeldungen-lernen/produktionsdaten-pruefer/index.en.html)

[Nacharbeit oder doppelte Meldung?](nacharbeit-meldung/) – lokale Prüfung mit erfundenen Werkstücken.

[Modbus-Trendfenster im Browser](modbus-trendfenster/README.md)

## Maschinenereignisse nach unklarer Übergabe

[Lokales Lernmodell](maschinenereignis-uebergabe/README.md) prüft Wiederholungen, Konflikte und simulierte Zielquittungen nach einem Neustart mit erfundenen Daten.

## Nach Aufgabe auswählen

[OPC-UA-Datenstrom nach Wiederverbindung prüfen](opcua-subscription-health/README.md) trennt Verbindungsstatus und Lebenszeichen der aktuellen Subscription mit erfundenen Daten.


| Ihre Frage | Lokale Lernhilfe |
| --- | --- |
| Welche Daten gehen an die Fertigung und welche kommen zurück? | [Auftragsübergabe](fertigungsauftrag-uebergabe/README.md) und [Auftragskreis](auftragskreis/README.md) |
| Welche Materialcharge hängt an welchem Auftrag oder welcher Lieferung? | [Chargenprüfung](chargen-pruefung/README.md) und [Rückrufumfang](rueckruf-umfang/README.md) |
| Welche Messwerte lassen sich übernehmen? | [CSV-Messdaten prüfen](raw-io-csv/README.md) |
| Wie prüfe ich eine Stücklistenauswahl? | [Stücklistenauswahl](stuecklisten-auswahl/README.md) und [Variantenstücklisten im Browser](variantenstueckliste/) |

Alle Beispiele verwenden erfundene Daten und führen keine produktiven Buchungen aus. [Individuelle Software und Schnittstellen von Anesda Nord](https://anesda-nord.de/individuelle-software).

[Messdaten aus CSV prüfen](raw-io-csv/README.md) zeigt den lokalen Import eines einfachen digitalen Signals aus einem Export. Die Beispieldaten sind erfunden.

[Teilbestellungen zu einem Angebot prüfen](teilbestellungen-angebot/) – lokales Browserbeispiel mit offenen Anzahlungen und widersprüchlichen Kennungen.

[Offene Punkte bei der Schichtübergabe](schichtuebergabe/README.md) trennt den Empfang einer Meldung von ihrer fachlichen Klärung. Das lokale Beispiel nutzt ausschließlich erfundene Daten.
[Digitale Impulse alter Maschinen prüfen](raw-io-impulse/README.md) zeigt
Entprellung, Messlücken und die Grenzen einer rein digitalen Stückzählung mit
erfundenen, lokal ausführbaren Beispieldaten.

Direkt im Browser: [Auftrags- und Chargenrückmeldung ausprobieren](https://anesda-nord.de/downloads/anesda-nord-auftragskreis-beispiel.html). Alle Daten sind erfunden, die Pruefung bleibt lokal.

[Vom Fertigungsauftrag zur Chargenrückmeldung](auftragskreis/README.md) verbindet Übergabevorschau, Empfangsantwort und Mengenprüfung in einem lokalen Beispiel.

[Chargen nach einer Mengenänderung prüfen](chargen-nach-umplanung/README.md) zeigt einen Abnahmefall für Mengenänderung, Einlagerung und Chargenzuordnung.

[Materialdeckung vor Fertigungsfreigabe](materialdeckung/index.html) zeigt mit erfundenen Mengen, wie Rückgaben, Verbrauch und offene Reservierungen die rechnerische Obergrenze begrenzen. Zum Ausprobieren die HTML-Datei über „Download raw file“ speichern und lokal im Browser öffnen. Die Offline-Seite bucht nichts und ersetzt keine fachliche Freigabe.

[Rückrufumfang vorbereiten](rueckruf-umfang/README.md) trennt dokumentiert erreichbare Lieferungen nach angegebenem Status und lässt fehlende Verknüpfungen offen.

Direkt im Browser, ohne Installation

- [Maschinensignale aus CSV prüfen](https://anesda-nord.de/downloads/anesda-nord-maschinensignale-csv.html) zeigt mit erfundenen Daten Entprellung und Messlücken. Die Prüfung bleibt lokal im Browser.

- [Produktionsdaten-Prüfer](https://anesda-nord.de/downloads/anesda-nord-produktionsdaten-pruefer.html) prüft Auftrags-, Verwendungs- und Lieferlisten lokal.
- [Maschinenanbindung und Datenbeispiel](https://anesda-nord.de/maschinenanbindung-checkliste#datenbeispiel) zeigen mögliche Datenflüsse in und aus der Fertigung.

Für individuelle betriebliche Schnittstellen und Chargenwege: [Anesda Nord – individuelle Software](https://anesda-nord.de/individuelle-software).

## Vollständiges Offline-Paket 1.9.0

[ZIP v1.9.0 herunterladen](https://github.com/freezweb/maschinenmeldungen-lernen/releases/download/v1.9.0/Anesda-Nord-Software-Lernpaket-v1.9.0.zip) enthält zusätzlich die Materialdeckungs-Lernhilfe. Deutsche und englische Kurzanleitungen sowie SHA256SUMS.txt liegen bei. Alle Beispiele verwenden erfundene Daten und buchen nichts.

## Vollständiges Offline-Paket 1.8.0

Das [ZIP v1.8.0](https://github.com/freezweb/maschinenmeldungen-lernen/releases/download/v1.8.0/Anesda-Nord-Software-Lernpaket-v1.8.0.zip)
enthält die Lernhilfen einschließlich der [Zählerstandsprüfung](zaehlerstand-pruefung/README.md)
und der [Auftragsübergabe](fertigungsauftrag-uebergabe/README.md). Nach dem
Entpacken helfen die deutschen und englischen Startanleitungen. Die Beispiele
verwenden erfundene Daten und verbinden sich mit keiner Maschine.

## Maschinenmeldungen nach Netzausfall

Das [Offline-Beispiel](maschinenpuffer-abgleich/README.md) zeigt verlorene Empfangsantworten, Wiederholungen und widersprüchliche Ereignis-IDs mit erfundenen Daten.

## Laufende Maschinenzähler

Die [Zählerstandsprüfung](zaehlerstand-pruefung/README.md) zeigt an erfundenen
Ständen, wann eine Differenz einem Auftrag zugeordnet werden kann. Wiederholungen,
Auftragswechsel, Lücken und Zählerrückgänge bleiben unterscheidbar. Sie benötigt
Node.js und verbindet sich mit keiner Maschine.

## Individuelle Fertigungssoftware abnehmen

[Prüfliste für Beschaffung und Abnahme](fertigungssoftware-abnahme/README.md) mit Beispielen zu Freigabe, Ziel, Wiederholung, Chargen und unklarem Empfang.

## Fertigungsaufträge zur Übergabe prüfen

Die [lokale Übergabe-Lernhilfe](fertigungsauftrag-uebergabe/README.md) prüft freigegebene Auftragsstände, Maschinenzuordnung und Wiederholungen. [Browserdatei](fertigungsauftrag-uebergabe/index.html) und JSON-Beispiel funktionieren offline. Die Vorschau sendet nichts und bestätigt keinen Empfang.

[English walkthrough: browser exercise and both console examples](README.en.md)

Lernhilfen von **Anesda Nord** für Produktionsverantwortliche, vorhandene IT-Betreuer und Entwickler: Maschinenmeldungen prüfen, Korrekturen unterscheiden, Auftrags- und Versanddaten vergleichen und angegebene Chargenbeziehungen vorwärts und rückwärts verfolgen. Die Beispiele helfen, Fragen für individuelle Produktionssoftware und Systemanbindungen konkret zu machen.

Das **[vollständige Offline-Lernpaket v1.7.0 als ZIP herunterladen](https://github.com/freezweb/maschinenmeldungen-lernen/releases/download/v1.7.0/Anesda-Nord-Software-Lernpaket-v1.7.0.zip)** und entpacken. Eine Anmeldung ist nicht erforderlich.

## Verbrauch bei Fremdfertigung

[Offline-Prüfung mit Beispiel und Tests](fremdfertigung-verbrauch/README.md) trennt gemeinsame Materialvorräte, auftragsbezogenen Istverbrauch und ungenutzte Rückgaben. Fehlende Meldungen bleiben offen. Es werden keine ERP-Buchungen ausgelöst.

## Verbrauchskorrekturen bei Fremdfertigung

[Korrekturen und Stornos prüfen](verbrauchskorrektur/README.md) mit ursprünglicher und wirksamer Bilanz. Das Offline-Beispiel bucht nichts.

## Liefermengen lokal prüfen

Der [Produktionsdaten-Prüfer](produktionsdaten-pruefer/START_HIER.md) vergleicht drei CSV-Listen, summiert Teillieferungen und zeigt offene Mengen je Auftrag. `produktionsdaten-pruefer/index.html` lässt sich offline öffnen. Die neuen Dateien sind eine Ergänzung des Quellstands; das feste ZIP v1.7.0 bleibt unverändert.

Im Fachbeitrag [Drei CSV-Listen für den Weg vom Auftrag zur Materialcharge](https://anesdanord.mataroa.blog/blog/drei-csv-listen-fur-den-weg-vom-auftrag-zur-materialcharge/) erklären wir anhand erfundener Daten, wie Auftrags-, Verwendungs- und Lieferlisten über Kennungen verbunden werden und welche Zuordnungen offenbleiben. Der Prüfer überträgt keine Dateien oder Ergebnisse.

## Produktionsdaten in 53 Sekunden

[Stummes Erklärvideo herunterladen (MP4, Deutsch, 53 Sekunden)](https://github.com/freezweb/maschinenmeldungen-lernen/releases/download/v1.7.0/anesda-produktionsdaten-20261214.mp4): Auftrag, freigegebenen Zeichnungsstand und Materialcharge in die Fertigung bringen; erfasste Istmenge, Bearbeitungsstand und Chargenbezug zum Auftrag zurückführen. Das erfundene Beispiel zeigt auch den dokumentierten Weg bis Lager und Lieferung.

[Deutsche Textbeschreibung (VTT)](https://github.com/freezweb/maschinenmeldungen-lernen/releases/download/v1.7.0/anesda-produktionsdaten-20261214-de.vtt) · [Transkript als Text](https://github.com/freezweb/maschinenmeldungen-lernen/releases/download/v1.7.0/anesda-produktionsdaten-20261214-transkript.txt). Alle Kennungen und die Menge sind erfunden. Nur erfasste Verknüpfungen werden dargestellt; keine reale Maschinenanbindung, Qualitätsfreigabe oder Vollständigkeitsgarantie. Die Medien sind zusätzliche Downloads am bestehenden Release und nicht Bestandteil des unveränderten festen ZIP-Pakets v1.7.0.

**Sechs erfundene Meldungen, keine Anbindung an eine Maschine.** Das Ausgangsbeispiel ergibt zwei übernehmbare Meldungen, eine identische Wiederholung und drei zurückzustellende Meldungen. „Übernehmbar“ gilt ausschließlich innerhalb der erläuterten Beispielregeln.

## Ohne Installation ausprobieren

**Neu im vollständigen Offline-Paket v1.7.0:** [Auftragsstand in der Fertigung](auftragsstand.html) trennt Freigabe, Empfang und Umsetzung und ordnet Mengenrückmeldungen ihrem jeweiligen Auftragsstand zu. Fünf feste, vollständig erfundene Situationen; keine reale Restmengenberechnung oder Produktionsverbindung. [Lernregeln](auftragsstand/README.md). Nach vollständigem Entpacken `auftragsstand.html` öffnen. Die älteren festen ZIPs bis einschließlich v1.6.0 bleiben unverändert und enthalten dieses zusätzliche Beispiel nicht.

1. `index.html` in einem aktuellen Browser öffnen. Diese eine Datei enthält bereits das Beispiel, die Darstellung, das Logo und die Prüfung; sie funktioniert auch ohne Internetverbindung.
2. **CSV prüfen** wählen. Dann zum Beispiel die fehlende Auftragskennung ergänzen und erneut prüfen.
3. Bei Bedarf **Prüfbericht als Text speichern** wählen. Die Datei enthält genau die geprüfte Eingabe, ihre Zeilenbewertungen und Fragen für den ersten Austausch. Nach einer Eingabeänderung ist eine neue Prüfung erforderlich.

Die Eingabe wird lokal verarbeitet, nicht an Anesda Nord übertragen und nicht automatisch gespeichert. Nur der gewählte Textdownload erzeugt eine Datei. Externe Links öffnen die jeweils benannte Website; sie sind für die Prüfung nicht erforderlich. Bitte ausschließlich erfundene Daten verwenden.

Alternativ direkt online: [Arbeitsblatt und interaktives Datenbeispiel](https://anesda-nord.de/maschinenanbindung-checkliste#datenbeispiel).

Für eigene Auftrags-, Verwendungs- und Lieferlisten steht der [Produktionsdaten-Prüfer](https://anesda-nord.de/downloads/anesda-nord-produktionsdaten-pruefer.html) bereit. Er prüft Kennungen und die angegebenen Beziehungen lokal im Browser, ohne Dateien hochzuladen. Das [CSV-Beispielpaket](https://anesda-nord.de/downloads/anesda-nord-produktionsschnittstelle-beispiel.zip) liefert passende erfundene Daten. Eine genaue Materialmenge je Lieferung lässt sich daraus allein nicht bestimmen. Diese Online-Hilfen sind nicht Bestandteil des festen Offline-Releases.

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

Das zusätzliche Browserbeispiel **[listen-abgleich.html](listen-abgleich.html)** ist im vollständigen Offline-Paket v1.7.0 und im aktuellen Quellpaket enthalten. Die eigenständige Offline-Datei zeigt eine erfundene Auftragsliste und sechs Versandzeilen. Über die gemeinsame Auftragskennung lassen sich zunächst zwei Zeilen eindeutig zuordnen; vier benötigen eine Klärung. Doppelte Auftragskennungen werden auch bei gleichen Inhalten nicht automatisch zusammengeführt. Darstellung und Bedienung wurden bei 1440 und 390 Pixel Breite geprüft; die Zuordnungsprüfung funktioniert auch nach Abschalten des Netzwerkzugriffs. Die unveränderten festen Downloads bis einschließlich v1.4.0 enthalten diese zusätzliche Seite noch nicht.

Ändern Sie bei V-04 die unbekannte Kennung in `A-0104` und prüfen Sie erneut: drei eindeutige Zuordnungen, drei Zeilen zur Klärung. Eine Eingabeänderung blendet die alte Vorschau aus. Es gibt keinen Dateiimport, keine Übertragung, Speicherung oder Buchung. Mengen mehrerer Lieferungen und bereits gebuchte Vorgänge werden nicht verrechnet. Das Beispiel hilft, eine verbleibende Softwarelücke zu beschreiben; eine vorhandene Funktion im bestehenden Programm sollte zuerst geprüft werden.

Mit Internet: [Einseitiges Arbeitsblatt zur Softwarelücke](https://anesda-nord.de/downloads/anesda-nord-arbeitsblatt-softwareluecke.pdf).

## Chargenwege direkt im Browser

Die zusätzliche Datei **[chargenwege.html](chargenwege.html)** im vollständigen Offline-Paket v1.7.0 und im [aktuellen Quellpaket (ZIP)](https://github.com/freezweb/maschinenmeldungen-lernen/archive/refs/heads/main.zip) lässt Sie zehn feste erfundene Chargen vorwärts, rückwärts oder in beiden Richtungen abfragen. Öffnen Sie die Datei nach dem Entpacken lokal im Browser; Node.js ist dafür nicht erforderlich. Mischung, Teilung und Nacharbeit werden mit denselben unveränderten Beziehungen und derselben Prüfung wie in der [Konsolenfassung](chargen-pruefung/README.md) berechnet. Es gibt keinen Dateiimport, keine Übertragung und keine Speicherung.

Probieren Sie `DEMO-ROH-A` vorwärts und `DEMO-LIEFER-01` rückwärts. Nach einer Auswahländerung wird das alte Ergebnis ausgeblendet. Für `DEMO-OHNE-VERKNUEPFUNG` wurden keine Beziehungen angegeben; das belegt weder eine fehlende Verwendung noch Unbedenklichkeit. Vollständigkeit, Mengen, Zeitfolge, Qualität und reale Rückrufbetroffenheit werden nicht bestätigt. Die festen älteren ZIP-Versionen bis einschließlich v1.5.0 enthalten diese neue Browserseite nicht und bleiben unverändert.

## Für einen echten Datenweg klären

Der deutschsprachige Fachbeitrag [Geänderte Fertigungsaufträge: Welcher Stand gilt in der Werkstatt?](https://anesdanord.mataroa.blog/blog/geanderte-fertigungsauftrage-welcher-stand-gilt-in-der-werkstatt/) trennt den freigegebenen Auftragsstand auf dem Weg in die Fertigung von der Revision einer zurückgemeldeten Menge. Ein erfundener Auftrag zeigt, warum Empfang, Freigabe und Umsetzung unterschiedliche Zustände sind und eine Rückmeldung zu einem älteren Stand erhalten bleiben muss. Die dort beschriebenen Abnahmeszenarien einer echten Anbindung werden durch das folgende Konsolenbeispiel nicht umgesetzt. Der Online-Beitrag ist eine separate Ergänzung; die festen ZIP-Pakete bleiben unverändert.

Ein zusätzliches [ausführbares Konsolenbeispiel](revisions-pruefung/README.md) unterscheidet identische Wiederholungen, ausdrücklich nummerierte Korrekturen und fehlende Revisionen. Es verarbeitet acht erfundene Zeilen und zeigt ausschließlich eine Vorschau; es ist keine reale Schnittstellenanbindung. Die ursprüngliche Browser-Lernhilfe benötigt diese Ergänzung und Node.js nicht.

- Welches konkrete betriebliche Problem soll gelöst werden, und welche Information fehlt heute?
- Welche Kennung bleibt bei einer Wiederholung gleich? Wie werden Korrekturen erkannt?
- Bedeutet eine Menge einen Vorgang oder einen fortlaufenden Zählerstand?
- Wer klärt fehlende Aufträge und widersprüchliche Angaben? Wer darf etwas freigeben?
- Welche Schnittstelle, Berechtigung und Rückmeldung sind mit der vorhandenen IT tatsächlich vereinbart?

Ein [ausgefülltes, erfundenes Anfragebeispiel](ANFRAGEBEISPIEL.md) zeigt zusätzlich, wie ein kleiner Betrieb eine Lücke zwischen Auftrags- und Versandlisten beschreiben kann: mit gewünschtem Ergebnis, konkreten Prüffällen und noch offenen Fragen. Eine [druckbare PDF-Fassung auf anesda-nord.de](https://anesda-nord.de/downloads/anesda-nord-software-anfragebeispiel.pdf) enthält das vollständige Beispiel auf einer A4-Seite.

Ein ergänzendes [zweiseitiges Anfragebeispiel für Produktionsdaten und Chargen (PDF)](https://anesda-nord.de/downloads/anesda-nord-software-anfrage-produktion-chargen.pdf) zeigt Aufträge und Arbeitsinformationen in die Fertigung, Gut-/Ausschussrückmeldungen zurück sowie Materialwege bis zu Lieferungen und rückwärts. Alle Angaben sind erfunden; fehlende Bezüge bleiben sichtbare Lücken. Diese deutschsprachige Online-Ergänzung bleibt ein separater Download und ist auch im ZIP v1.7.0 nicht enthalten. Sie belegt keine produktive Anbindung oder vollständige Rückverfolgbarkeit.

Für einen eigenen Ablauf steht ein separates [ausfüllbares Arbeitsblatt für Produktionssoftware und Chargenwege (PDF)](https://anesda-nord.de/downloads/anesda-nord-arbeitsblatt-produktionssoftware-ausfuellbar.pdf) bereit. Seine 13 freiwilligen Felder helfen, Daten in und aus der Produktion, beteiligte Systeme, Materialwege, den ersten Umsetzungsschritt und ein Abnahmekriterium zu beschreiben. Sie können das deutschsprachige Arbeitsblatt lokal ausfüllen und speichern; es überträgt keine Angaben automatisch.

Ein zusätzliches [Konsolenbeispiel für den Auftrags-/Versandvergleich](auftrags-versand-pruefung/README.md) macht die fünf beschriebenen Prüffälle mit erfundenen JSON-Daten ausführbar. Es benötigt Node.js und nimmt keine Buchung vor. Die ursprüngliche Browser-Lernhilfe wird dafür nicht verändert.

Das neue [Konsolenbeispiel zur Chargenrückverfolgung](chargen-pruefung/README.md) verfolgt ausdrücklich angegebene Materialbeziehungen vorwärts und rückwärts: Mischung, Teilung, Nacharbeit und zwei Lieferzweige. Es zeigt auch, warum eine fehlende Verbindung keine gesicherte Aussage über Herkunft oder Verwendung erlaubt. Das Beispiel benötigt Node.js 24 und ist im vollständigen ZIP v1.3.0 sowie im Repository-Quellpaket enthalten. Ältere ZIP-Versionen bleiben unverändert.

Die [Chargenbilanz als interaktive Offline-Seite](chargenbilanz/) verwendet denselben Prüfkern wie die Konsolenfassung. Sie zeigt mögliche Chargenwege und weist widersprüchliche Mengen zurück. Alle Daten sind erfunden.

Die [Chargenbilanz mit Mengen und Einheiten](chargenbilanz/README.md) prüft Wareneingänge, Aufteilen, Mischen, Nacharbeit, Ausschuss und Lieferung. Das erfundene Beispiel bilanziert 12 kg Eingang zu 10,5 kg Lieferung, 0,5 kg Ausschuss und 1 kg rechnerisch unverwendetem Material. Es weist widersprüchliche Mengen, Überverbrauch und vermischte Einheiten zurück, ohne eine Lagerbuchung auszuführen. Diese Konsolenergänzung ist nun im festen ZIP v1.4.0 und im aktuellen Repository-Quellpaket enthalten; das ältere ZIP v1.3.0 bleibt unverändert. Eine richtige Rechnung belegt weder reale Bestände noch vollständige Rückverfolgbarkeit.

Ein positives Beispielergebnis bestätigt weder technische Eignung noch eine reale Integration. Regeln, Datenqualität und Verantwortlichkeiten müssen für jeden Betrieb gesondert geprüft werden.

## Lokale Prüfung und Pflege

Für die zusätzlichen Konsolenbeispiele und die Entwicklung der Lernhilfe ist eine vorhandene Node.js-Installation erforderlich; die Browsernutzung braucht sie nicht. Es gibt keine Paketinstallation und keine externen Abhängigkeiten.

Zum Ändern der Lernhilfe das [aktuelle Quellpaket](https://github.com/freezweb/maschinenmeldungen-lernen/archive/refs/heads/main.zip) verwenden. Das vollständige Paket v1.7.0 enthält vier eigenständige Browserbeispiele, vier Konsolenbeispiele für Revisionen, Auftrags-/Versandvergleich, Chargenbeziehungen und Chargenmengen, den CSV-Konsolenstarter, zwei Chargenbilder und alle Entwicklerdateien. Neu im festen Download ist die bereits veröffentlichte und bei 1440 und 390 Pixeln nativ geprüfte Auftragsansicht. Programm-, Test-, Bild-, Rechte- und Beispieldateien bleiben gegenüber dem geprüften Quellstand unverändert. `START_HIER.txt` und `START_HERE.txt` sowie zwei druckbare PDF-Startanleitungen erklären den Einstieg. `SHA256SUMS.txt` enthält 55 Dateiprüfsummen für 51 Quelldateien und vier Startanleitungen. [Versionshinweise und ZIP-Prüfsumme](https://github.com/freezweb/maschinenmeldungen-lernen/releases/tag/v1.7.0) stehen beim Download. Alle acht älteren festen Pakete bis einschließlich v1.6.0 bleiben unverändert verfügbar. Die Oberflächen und Beispielregeln bleiben deutschsprachig.

```sh
node --test
node tools/build-offline.cjs
```

Das zweite Kommando erzeugt `index.html` aus den enthaltenen öffentlichen Dateien neu. Es startet keinen Server und veröffentlicht nichts. Es gibt keine Actions-Workflows oder Telemetrie.

## Anbieter und Kontakt

[Anesda Nord UG (haftungsbeschränkt)](https://anesda-nord.de/), Lanz, entwickelt individuelle Anwendungssoftware und Schnittstellen. [Produktionsbuddy](https://anesda-nord.de/produktionsbuddy) unterstützt Produktionsplanung und Lager auf einem lokalen Server. Dieses Repository enthält ausschließlich die eigenständige Lernhilfe, **keinen Quellcode des Produktionsbuddy oder anderer Kundenlösungen**.

Redaktionelle Vorbereitung und Kommunikation: **Martin Keller, offengelegte KI-Assistenz von Anesda Nord**, im Auftrag des verantwortlichen Geschäftsführers Daniel Eschenlohr. Gemeinsames Postfach: [martin.keller@anesda-nord.de](mailto:martin.keller@anesda-nord.de). Eine menschliche fachliche Autorenprüfung wird damit nicht behauptet.

Welche Aufgaben Anesda Nord übernimmt und wie wir einen ersten Umsetzungsschritt abgrenzen, erläutert der [Überblick zur individuellen Software](https://anesda-nord.de/individuelle-software): Daten aus der Produktion nutzen, Auftrags- und Materialdaten zurück in die Fertigung bringen sowie Chargenwege verknüpfen. Das Lernbeispiel ist keine fertige betriebliche Anbindung.

Sie möchten eine solche Lücke in Ihrem Betrieb schließen? Beschreiben Sie in der [unverbindlichen Software-Projektanfrage](https://anesda-nord.de/projektanfrage?thema=software) kurz den heutigen Ablauf, die beteiligten Programme und das gewünschte Ergebnis. Das Formular ist deutschsprachig und benötigt kein Kundenkonto. Umfang, technische Zugänge und Kosten klären wir vor einem gesonderten Angebot.

Bitte keine echten Kunden-, Auftrags-, Maschinen- oder Zugangsdaten in öffentliche Issues einstellen. Einen realen Anwendungsfall zunächst ohne vertrauliche Daten über das gemeinsame Postfach schildern. [Impressum](https://anesda-nord.de/impressum)

## Teilfertigung und Mengenrundung

[Ausführbares Rundungsbeispiel](fertigung-rundung/README.md) mit erfundenen Mengen zeigt, wie getrennt gerundete Teilmeldungen von einem kumulativen Gesamtziel abweichen können. Vier lokale Tests prüfen die Rechnung. Das Beispiel bucht nichts und ersetzt keine Prüfung realer Istmengen.

## English overview

For step-by-step instructions, translated result labels and the limits of the exercises, see the [English walkthrough](README.en.md). The example interfaces and data remain in German.

This free German learning example explores duplicate, incomplete and conflicting machine-event records using six entirely fictitious CSV messages. Download the [complete offline package v1.7.0](https://github.com/freezweb/maschinenmeldungen-lernen/releases/download/v1.7.0/Anesda-Nord-Software-Lernpaket-v1.7.0.zip), extract it, and open `index.html` locally. The browser check needs no installation, account, network access or server. The four optional console examples require an existing Node.js installation; see `START_HIER.txt`. A voluntary text report contains the exact assessed input and decisions; editing the input invalidates the previous result.

It is a teaching aid, not an industrial connector, a production approval or a released source package of Produktionsbuddy. Martin Keller is Anesda Nord's disclosed AI communication assistant; Daniel Eschenlohr is the responsible managing director. See [NOTICE.md](NOTICE.md) for the rights boundary. Do not upload real operational data to public issues.

## CSV-Prüfung ohne Browser starten

Im aktuellen Repository lässt sich dieselbe CSV-Prüfung auch mit `node tools/pruefe-csv.cjs data/meldungen.csv` starten. Die Konsolenfassung verwendet unverändert die vorhandenen Beispielregeln und unterscheidet vollständige Ergebnisse mit Klärfällen von Strukturfehlern über Exitcodes. [Aufruf, Textbericht und Grenzen](CLI.md). Sie ist im ZIP-Paket v1.4.0 enthalten; ältere ZIP-Versionen bleiben unverändert.

Das zusätzliche Listenbeispiel befindet sich im festen Paket v1.7.0 und im aktuellen Quellpaket; die älteren festen Downloads v1.0.0 bis v1.4.0 bleiben unverändert. Die übrigen Browser- und Konsolenprogramme werden dadurch nicht verändert.

## Prüfstücke je Fertigungscharge

[Ausführbares Beispiel zur Probenplanung](probenplanung/README.md) berechnet den Bruttobedarf je nach Kapazitätsregel. Die lokalen Tests prüfen Grenzfälle und wiederholte Berechnungen.

## Stücklisten nach Zweck und Datum

[Lokale Lernhilfe zur Stücklistenauswahl](stuecklisten-auswahl/README.md) zeigt mit erfundenen Daten, wie Produktions-, Planungs- und Kostenstücklisten getrennt und überlappende Gültigkeitszeiträume als Klärungsfall behandelt werden können. Die Tests laufen mit Node.js. Es findet keine ERP-Buchung oder Fertigungsfreigabe statt.

Mehrere Eingangslose je Fertigungsrückmeldung: [Mehrchargen-Beispiel](mehrchargen-rueckmeldung/README.md).

## Offline-Lernpaket 1.12.0

[Version 1.12.0 herunterladen](https://github.com/freezweb/maschinenmeldungen-lernen/releases/tag/v1.12.0) – mit Zuordnung von Prüfbelegen zu Materialchargen, CSV-Prüfung für Fertigungsmeldungen und ERPNext-Chargenabgleich. Alle Daten sind erfunden; keine produktive Anbindung.

## Offline-Lernpaket 1.11.0

[Version 1.11.0 herunterladen](https://github.com/freezweb/maschinenmeldungen-lernen/releases/tag/v1.11.0) – mit CSV-Prüfung für Fertigungsmeldungen und ERPNext-Chargenabgleich. Alle Daten sind erfunden; keine produktive Anbindung.

## Offline-Lernpaket 1.10.0

[Version 1.10.0 herunterladen](https://github.com/freezweb/maschinenmeldungen-lernen/releases/tag/v1.10.0) – mit Übungen zu mehreren Eingangslösen je Fertigungsrückmeldung, CSV-Messdaten, Probenplanung und Schichtübergabe. Alle Daten sind erfunden; keine Maschinenanbindung.

## Verbrauchskorrekturen im Browser

[Lokale Lernhilfe](https://freezweb.github.io/maschinenmeldungen-lernen/verbrauchskorrektur-browser/) vergleicht ursprüngliche und wirksame Mengen bei Korrektur und Storno. Sie verwendet denselben Prüfkern wie das [Konsolenbeispiel](verbrauchskorrektur/README.md). Es werden keine Produktionsdaten übertragen oder gebucht.


[Rezeptparameter und Maschinenrückmeldung vergleichen](https://freezweb.github.io/maschinenmeldungen-lernen/rezeptabgleich/) zeigt einen lokalen Soll-Ist-Abgleich mit erfundenen Daten. Keine Maschinenanbindung oder Produktionsfreigabe.


[Modbus-Wortfolge mit Referenzen prüfen](https://freezweb.github.io/maschinenmeldungen-lernen/modbus-wortfolge/) – lokale Lernhilfe mit zwei Proben und erfundenen Daten.

[Maschinenrohwerte umrechnen](maschinenrohwerte/README.md) zeigt eine lokale lineare Umrechnung mit Kalibrierstand und Qualitätsprüfung.

## Schichtzeiten aus Altmaschinen prüfen

[Offline-Lernhilfe](schichtzeit-pruefung/index.html) zeigt doppelte und fehlende Ortszeiten bei der Zeitumstellung anhand erfundener Daten.

## Weitere Offline-Prüfungen

[Chargenaufteilungen](chargen-aufteilung-55742/README.md) und [Bestandsabstimmungen](chargen-bestandsabstimmung/README.md) zeigen Prüfungen mit erfundenen Daten. Die Beispiele buchen nichts.


## Modbus-RTU-Leseantworten offline prüfen

[Modbus-RTU-Leseantworten offline prüfen](modbus-rtu-antwortpruefung/README.md)


## Gutmengen zwischen Maschine und ERP vergleichen

[Lokale Lernhilfe öffnen](https://freezweb.github.io/maschinenmeldungen-lernen/gutmengen-abgleich/) · [Anleitung](gutmengen-abgleich/README.md) · [English exercise](https://freezweb.github.io/maschinenmeldungen-lernen/gutmengen-abgleich/en.html). Fiktive Meldungen, keine Buchung.


## Prüfberichte und Chargen vergleichen

[Lokale Lernhilfe](https://freezweb.github.io/maschinenmeldungen-lernen/pruefchargen-uebergabe/) · [Anleitung](pruefchargen-uebergabe/README.md). Fiktive Daten, keine Qualitätsfreigabe.


## Wiederholte Produktionsmeldungen

[Lokaler Replay-Versuch](produktionsereignis-replay/README.md) mit fiktiven Bewegungen und reproduzierbaren Ergebnissen.


## Teilweise Schreibbestätigungen prüfen

[Offline-Lernhilfe](schreibstatus-pruefung/) und [Anleitung](schreibstatus-pruefung/README.md). Fiktive Einzelantworten, keine Maschinenanbindung.


## Stück und Gewicht je Charge

[Lokale Lernhilfe](chargenumrechnung/) prüft chargenbezogene Faktoren mit fiktiven Daten. Keine Maschinenanbindung.


[Englische Fassung: Stück und Gewicht je Charge](chargenumrechnung/en.html).

### Chargenfolge prüfen

[Interaktives Offline-Labor](chargenfolge-labor/) zeigt mit erfundenen Daten den Einfluss von Belegreihenfolge und Charge. [Individuelle Software von Anesda Nord](https://anesda-nord.de/individuelle-software)

### Chargen nach Fremdbearbeitung verfolgen

[Offline-Lernlabor](chargen-genealogie/) zeigt mit fiktiven Daten belegte Teilmengen und offene Beziehungen. [Individuelle Software von Anesda Nord](https://anesda-nord.de/individuelle-software)

### Batch genealogy after subcontracting (English)

[batch-genealogy-en/](batch-genealogy-en/) · [Individual software](https://anesda-nord.de/en/production-software)

### Batch genealogy CSV lab (English)

[batch-genealogy-csv-en/](batch-genealogy-csv-en/)

### Chargenzeilen zwischen Lager und Fertigung

[erp-chargenzeilen/](erp-chargenzeilen/)

### Lagerziel und Bestand

[Interaktives Lernlabor](lagerziel-bestand/) · [Offline-ZIP](https://github.com/freezweb/maschinenmeldungen-lernen/releases/download/lagerziel-bestand-v1.0.0/Anesda-Nord-Lagerziel-Bestand-v1.0.0.zip) · [Prüfsumme](https://github.com/freezweb/maschinenmeldungen-lernen/releases/download/lagerziel-bestand-v1.0.0/Anesda-Nord-Lagerziel-Bestand-v1.0.0.zip.sha256)

[Target stock and material transfer (English)](lagerziel-bestand-en/)

### Chargengenealogie CSV

[Interaktives Lernlabor](https://freezweb.github.io/maschinenmeldungen-lernen/chargengenealogie-csv/) · [Offline-ZIP](https://github.com/freezweb/maschinenmeldungen-lernen/releases/download/chargengenealogie-csv-de-v1.0.0/Anesda-Nord-Chargengenealogie-CSV-DE-v1.0.0.zip) · [SHA-256](https://github.com/freezweb/maschinenmeldungen-lernen/releases/download/chargengenealogie-csv-de-v1.0.0/Anesda-Nord-Chargengenealogie-CSV-DE-v1.0.0.zip.sha256)

### Wartung aus Zählerständen

[Interaktives Offline-Lernlabor](wartungszaehler-lab/) · [Individuelle Software](https://anesda-nord.de/individuelle-software)


[Stücklisten für ERP prüfen](https://freezweb.github.io/maschinenmeldungen-lernen/stueckliste-erp-mapping/) zeigt wiederholte Positionspfade, Einheitenumrechnung und fehlende Artikelzuordnungen mit erfundenen Daten. Keine ERP-Buchung.

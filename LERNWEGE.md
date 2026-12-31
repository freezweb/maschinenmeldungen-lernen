# Produktionsdaten und Chargen für den Mittelstand

Für Fertigungsbetriebe mit älteren Maschinen: Die Beispiele zeigen, wie
Auftragsdaten zur Fertigung gelangen und wie Rückmeldungen und Materialchargen
wieder einem Auftrag oder einer Lieferung zugeordnet werden. Beginnen Sie unten
mit der Frage, bei der heute Informationen zwischen Maschine, ERP und Lager
fehlen. Alle Prüfungen verwenden erfundene Daten und lösen keine Buchung aus.

Für einen eigenen Ablauf [unverbindlich Software anfragen](https://anesda-nord.de/projektanfrage?thema=software&utm_source=maschinenmeldungen-lernen&utm_medium=lernwerkzeug&utm_campaign=produktionssoftware&utm_content=readme-einstieg). Bitte keine vertraulichen Betriebsdaten mitsenden.

## Chargenzeilen zwischen Lager und Fertigung prüfen

[Chargenzeilen im Browser prüfen](https://freezweb.github.io/maschinenmeldungen-lernen/erp-chargenzeilen/) zeigt mit fiktiven Gramm-Mengen, wie Lagerzeilen den Fertigungszeilen zugeordnet bleiben. Eine gleiche Gesamtmenge allein belegt die Zuordnung nicht. Die Prüfung läuft lokal und bucht nichts. [Quellcode und Tests](https://github.com/freezweb/maschinenmeldungen-lernen/tree/learning-pages/erp-chargenzeilen).

## Welchen Ablauf möchten Sie prüfen?

Wählen Sie ein kostenloses Lernbeispiel. Alle Beispiele verwenden erfundene Daten und führen keine Buchungen oder Maschinensteuerung aus.

| Ihre Aufgabe | Direkt ausprobieren |
| --- | --- |
| Daten aus einer älteren Maschine erfassen | [Maschinensignale aus CSV prüfen](https://anesda-nord.de/downloads/anesda-nord-maschinensignale-csv.html) |
| Aufträge an die Fertigung geben und Rückmeldungen prüfen | [Auftrags- und Chargenrückmeldung](https://anesda-nord.de/downloads/anesda-nord-auftragskreis-beispiel.html) |
| Materialchargen einer Lieferung zuordnen | [Vom Auftrag bis zur Liefercharge](https://anesda-nord.de/downloads/anesda-nord-chargenwege-beispiel.html) |

Wie Anesda Nord individuelle Produktionssoftware und Schnittstellen für Ihren Ablauf entwickelt, erfahren Sie in der [Leistungsübersicht](https://anesda-nord.de/individuelle-software). Über die [unverbindliche Projektanfrage](https://anesda-nord.de/projektanfrage?thema=software&utm_source=maschinenmeldungen-lernen&utm_medium=lernwerkzeug&utm_campaign=produktionssoftware&utm_content=readme) können Sie das gewünschte Ergebnis beschreiben. Bitte keine vertraulichen Betriebs- oder Zugangsdaten senden.

## Kostenlos im Browser ausprobieren

[Alle Lernbeispiele öffnen](https://freezweb.github.io/maschinenmeldungen-lernen/)

- [Aufträge an die Fertigung übergeben](https://freezweb.github.io/maschinenmeldungen-lernen/fertigungsauftrag-uebergabe/)
- [Maschinenzähler beim Auftragswechsel zuordnen](https://freezweb.github.io/maschinenmeldungen-lernen/zaehler-auftragswechsel/)
- [Chargen bis zur Lieferung verfolgen](https://freezweb.github.io/maschinenmeldungen-lernen/produktion-bis-lieferung/)

Alle Beispiele verwenden erfundene Daten. Sie buchen nichts und steuern keine Maschinen. Für einen eigenen Ablauf [unverbindlich Software anfragen](https://anesda-nord.de/projektanfrage?thema=software&utm_source=maschinenmeldungen-lernen&utm_medium=lernwerkzeug&utm_campaign=produktionssoftware&utm_content=readme-start).

[Qualitätsprüfung zu Zwischen- und Endprodukten zuordnen](https://freezweb.github.io/maschinenmeldungen-lernen/qualitaetspruefung-zwischenprodukt/) zeigt im Browser mit erfundenen Daten, wie Artikel und Arbeitskartenreferenz geprüft werden. Es erfolgt keine Qualitätsfreigabe oder Buchung.
[Seriennummern je Maschine zuordnen](https://freezweb.github.io/maschinenmeldungen-lernen/seriengenealogie/) zeigt mit erfundenen Daten den Einbau und Austausch einzelner Bauteile.


## Programmstand je Fertigungsauftrag prüfen

Das [Offline-Beispiel](programmstand-auftragsabgleich/README.md) vergleicht gemeldete Programmkennungen und Revisionen mit der freigegebenen Referenz für Auftrag und Maschine. Widersprüche bleiben zur Klärung offen. Alle Daten sind erfunden, eine Produktionsfreigabe erfolgt nicht.

## ERP-Aufträge und Fertigungsquittungen prüfen

Das [Fertigungsfluss-Labor](https://github.com/freezweb/maschinenmeldungen-lernen/releases/tag/fertigungsfluss-labor-v1.1.0) ordnet CSV-Auftragsfelder lokal zu und zeigt Empfang, Prüfung und simulierte Anwendung getrennt. Es nutzt erfundene Daten und steuert keine Maschinen. [Offline-Paket 1.1.0](https://github.com/freezweb/maschinenmeldungen-lernen/releases/tag/fertigungsfluss-labor-v1.1.0).


## In zwei Schritten ausprobieren

1. [Chargenaufteilung im Browser prüfen](https://freezweb.github.io/maschinenmeldungen-lernen/chargen-aufteilung-55742/) oder [Bestand vor einer Korrektur prüfen](https://freezweb.github.io/maschinenmeldungen-lernen/chargen-bestandsabstimmung/).
2. Die Beispiele verwenden erfundene Daten und buchen nichts. Für einen eigenen Ablauf [eine unverbindliche Softwareanfrage stellen](https://anesda-nord.de/projektanfrage?thema=software&utm_source=maschinenmeldungen-lernen&utm_medium=lernwerkzeug&utm_campaign=produktionssoftware&utm_content=readme-start).


- [Projektstart für Produktionssoftware vorbereiten](https://freezweb.github.io/maschinenmeldungen-lernen/produktionssoftware-projektstart/)

Kostenlose Offline-Lernbeispiele von **Anesda Nord** zeigen, wie Daten aus der
Fertigung geprüft, Aufträge an die Fertigung übergeben und Materialchargen
nachvollzogen werden können. Alle Beispieldaten sind erfunden.

- [Produktionsintegration: Einstieg](produktionsstart/README.md)
- [Aufträge und Rückmeldungen prüfen](auftragskreis/README.md)
- [Chargenwege aus CSV prüfen](chargen-csv/README.md)
- [Node-RED-Flow importieren](node-red-machine-events/README.md)
- [English overview](README.en.md)
- [Chargenspur mit Python prüfen](chargenspur-python/README.md) – Mengenbilanz und Teilversand mit erfundenen Daten.

Für einen eigenen Ablauf: [Software-Projekt unverbindlich anfragen](https://anesda-nord.de/projektanfrage?thema=software&beispiel=beide&utm_source=maschinenmeldungen-lernen&utm_medium=lernwerkzeug&utm_campaign=produktionssoftware&utm_content=readme).
Das Formular ist auf Deutsch und benötigt kein Konto. Bitte keine vertraulichen
Daten oder Zugangsdaten mitsenden. Martin Keller ist die offengelegte KI-Assistenz
von Anesda Nord. [Hinweise zu Rechten und Umfang](NOTICE.md).


## Chargen vor der Buchung prüfen

- [Bestandskorrektur vorbereiten](https://github.com/freezweb/maschinenmeldungen-lernen/blob/main/chargen-bestandsabstimmung/README.md) – fiktive Bestände prüfen und fehlende Chargenzuordnungen erkennen.
- [Chargenaufteilung bei Fertigungsbuchungen prüfen](https://github.com/freezweb/maschinenmeldungen-lernen/blob/main/chargen-aufteilung-55742/README.md) – Materialübergaben und Verbrauch je Charge vergleichen.

Beide Beispiele laufen offline mit Python und buchen nichts.

---

# [Wareneingänge auf mehrere Materialbedarfe prüfen](wareneingang-bedarf/README.md)

[![Fiktive Zuordnung von zwei Rollen zu drei Bedarfen und einer Mehrmenge](assets/wareneingang-zuordnung.svg)](https://freezweb.github.io/maschinenmeldungen-lernen/wareneingang-bedarf/)

[Im Browser ausprobieren](https://freezweb.github.io/maschinenmeldungen-lernen/wareneingang-bedarf/) – mit erfundenen Rollen, Teilmengen und ausdrücklich ausgewiesener Mehrmenge.

[Offline-Lernpaket 1.17.0 direkt herunterladen](https://github.com/freezweb/maschinenmeldungen-lernen/releases/download/v1.17.0/Anesda-Nord-Software-Lernpaket-v1.17.0.zip)

[Einstieg in die Produktionsintegration](produktionsstart/README.md) führt durch Datenvertrag, Auftragskreis und Chargenzuordnung.

# Produktionsdaten verstehen – kostenlose Offline-Lernbeispiele

[Zählerstände beim Auftragswechsel zuordnen](zaehler-auftragswechsel/README.md) · [Vier Fälle im Browser](https://freezweb.github.io/maschinenmeldungen-lernen/zaehler-auftragswechsel/)

[Maschinendaten vor der KI-Auswertung prüfen](industrial-ai-data-readiness/README.md)

## Ihren eigenen Fertigungsablauf beschreiben

Fehlen zwischen Maschine, ERP und Lager Auftrags-, Mengen- oder Chargenangaben? [Beschreiben Sie Ihren Ablauf unverbindlich](https://anesda-nord.de/projektanfrage?thema=software&utm_source=maschinenmeldungen-lernen&utm_medium=lernwerkzeug&utm_campaign=produktionssoftware&utm_content=readme). Für die Anfrage genügen eine E-Mail-Adresse und Ihr Anliegen. Bitte keine Passwörter oder vertraulichen Kundendaten mitsenden.

Die Lernbeispiele stammen von **Anesda Nord**. Wir entwickeln [individuelle Software und Schnittstellen für die Produktion](https://anesda-nord.de/individuelle-software). Die Beispiele verwenden erfundene Daten und führen keine betrieblichen Buchungen aus.

## Einstieg mit Node-RED

[Importierbarer Offline-Flow](node-red-machine-events/README.md) prüft erfundene Maschinenmeldungen auf Wiederholungen und Widersprüche vor einer möglichen ERP-Übergabe. Die Anleitung beschreibt den Import von [flow.json](node-red-machine-events/flow.json). Der Flow verbindet sich mit keiner Maschine oder ERP-Instanz und bucht nichts.

English: [Import the offline Node-RED flow](node-red-machine-events/README.md) to review synthetic machine events before a possible ERP handover. The flow has no machine or ERP connection and books nothing.

[Chargenwege aus einer CSV prüfen](https://freezweb.github.io/maschinenmeldungen-lernen/chargen-csv/) zeigt mit erfundenen Daten, wie ausdrücklich erfasste Materialbeziehungen vorwärts und rückwärts geprüft werden. Unvollständige Paarzuordnungen werden abgewiesen. [Quellen und CLI](chargen-csv/README.md).

## Drei Einstiege direkt im Browser

- [Maschinensignale aus CSV prüfen](https://anesda-nord.de/downloads/anesda-nord-maschinensignale-csv.html) – Messlücken und Signalzustände unterscheiden.
- [Aufträge in die Fertigung und Rückmeldungen prüfen](https://anesda-nord.de/downloads/anesda-nord-auftragskreis-beispiel.html) – Empfang, Mengen und Wiederholungen nachvollziehen.
- [Chargenwege verfolgen](https://anesda-nord.de/downloads/anesda-nord-chargenwege-beispiel.html) – Material und Lieferung vorwärts und rückwärts zuordnen.

Die Beispiele von Anesda Nord verwenden erfundene Daten und prüfen lokal im Browser. Sie buchen nichts und verbinden keine Produktionsanlage.

[Chargen nach Verwendbarkeit planen](chargen-fefo/) zeigt mit erfundenen Daten, wie freie Mengen nach Ablaufdatum ausgewählt werden. Die Planung bucht oder reserviert nichts.

[Wieder lesbar nach einem Ausfall?](verbindungsstatus-pruefung/README.md) – lokale Prüfung beobachteter Leseversuche. Die Produktionsmengen bleiben ungeprüft.

[Offline-Lernpaket 1.12 herunterladen](https://github.com/freezweb/maschinenmeldungen-lernen/releases/tag/v1.12.0) – ZIP mit lokalen Übungen zu Fertigungsmeldungen, Chargen und Prüfbelegen. Deutsche und englische Kurzanleitung; alle Daten sind erfunden.

[Öffentliche Fragen zu Produktionsdaten stellen](https://github.com/freezweb/maschinenmeldungen-lernen/discussions/3) – bitte nur erfundene Beispiele, keine Betriebs- oder Zugangsdaten.


[Materialrückgabe oder Kundenretoure?](interne-materialrueckgabe/README.md) – ein fiktives Beispiel für Lager und Fertigung mit Mengenabgleich und drei Abnahmefällen.

[Chargenereignisse zwischen zwei Werken als IR-8536-Modellbeispiel](chargen-ereignisse-ir8536/README.md) prüft Herstellung, Versand und Empfang und erzeugt lokale JSON-Dateien mit verknüpften Prüfsummen.

[OPC-UA-Alarmfelder lokal pruefen](opc-ua-alarm-filter/README.md) - Beispiel mit asyncua und erfundenen Daten.

[Alte und neue Maschinenmeldungen vergleichen](meldungsversionen/README.md) zeigt mit erfundenen Daten, wie zwei Versionen über eine explizite Erfassungskennung verglichen werden.

[Chargenereignisse im Browser vergleichen](https://freezweb.github.io/maschinenmeldungen-lernen/chargenereignisse-experiment/) – mit erfundenen Daten.


[Chargenereignisse mit Zeit- und Referenzzuordnung vergleichen](chargenereignisse-experiment/README.md) – reproduzierbarer Offline-Versuch mit erfundenen Daten.

[Stückfreigaben und Korrekturen im Browser prüfen](stueckfreigabe/) zeigt Teilfreigaben, Wiederholungen und die Differenz zum ursprünglichen Stücksatz mit erfundenen Daten.

[Maschinenstillstände prüfen](stillstand-pruefung/README.md) zeigt überlappende Zeiträume und identische Wiederholungen mit erfundenen Daten.

[Chargen und Prüfbelege im Browser zuordnen](https://freezweb.github.io/maschinenmeldungen-lernen/chargen-pruefbelege/) – [Quelltext und Grenzen](chargen-pruefbelege/README.md), ausschließlich erfundene Daten.

[Teilbestellungen zu einem Angebot prüfen](teilbestellungen-angebot/README.md) – lokale Fertigungsvorschau mit erfundenen Daten, Wiederholungen und offenen Anzahlungen.

[Mehrere Ausgangschargen planen](mehrfachchargen-45911-20261218/README.en.md)

[OPC-UA-Puffer und Abholintervalle vergleichen](opcua-queue-lab/README.md) – fiktives Schubmodell ohne Geräteverbindung oder OPC-UA-Implementierung.
[OPC-UA-Wiederverbindung und Statusanzeige vergleichen](opcua-reconnect-status/README.md) – lokaler Versuch mit zwei Node-RED-Modulversionen.

**Einstieg nach Aufgabe**

- [Direkt im Browser ausprobieren](#direkt-im-browser-ausprobieren) – Signale, Auftrags- und Chargenwege mit Beispieldaten.
- [Datenwege in der Produktion](#datenwege-in-der-produktion) – Zuordnungen zwischen Maschine, ERP und Lager.
- [Nach Aufgabe auswählen](#nach-aufgabe-auswählen) – lokale Lernhilfen für einzelne Arbeitsschritte.
- [Einen betrieblichen Datenweg besprechen](#einen-betrieblichen-datenweg-besprechen) – unverbindliche Projektanfrage.

[Zählerüberläufe mit belegter Anzahl prüfen](zaehlerueberlauf-beleg/README.md) zeigt eine lokale Lernrechnung für alte Maschinenzähler.

[Vom Auftrag bis zur Liefercharge im Browser](https://freezweb.github.io/maschinenmeldungen-lernen/produktion-bis-lieferung/) verbindet Auftragsübergabe, Mehrchargen-Rückmeldung und Lieferzuordnung. Alle Daten sind erfunden und bleiben lokal.

## Vom Auftrag bis zur Liefercharge

[Durchgängiges Offline-Beispiel](produktion-bis-lieferung/README.md) verbindet
Auftragsübergabe, Mehrchargen-Rückmeldung und Lieferzuordnung mit erfundenen Daten.

## Fertigchargen auf Teillieferungen zuordnen

[Offline-Prüfung mit erfundenen Mengen](lieferchargen-zuordnung/README.md) zeigt ausdrücklich zugeordnete und noch offene Liefermengen. Sie leitet keine Rohstoffanteile ab und bucht nichts.

## Restmengen aus gemeinsamer Fertigung

[Lokale Auftragsrest-Prüfung](auftragsrest-pruefung/README.md) trennt ausdrücklich zugeordnete Gutmengen von offenen Planungen. Ohne vollständige Zuordnung gibt sie keine planbaren Restmengen aus. Alle Daten sind erfunden.

[Chargen-Teilbewegungen im Browser](https://freezweb.github.io/maschinenmeldungen-lernen/chargenteilbewegungen/) und [offline prüfen](chargenteilbewegungen/README.md) zeigen Teilverbrauch, Rückgabe und Umklassifizierung mit erfundenen Daten.

[Produktionsdaten-Prüfer auf Englisch](https://freezweb.github.io/maschinenmeldungen-lernen/produktionsdaten-pruefer/index.en.html)

## Datenwege in der Produktion

[Umpacken und nachträgliche Entnahmen prüfen](umpack-pruefung-20261218/README.md) zeigt mit ausführbaren Beispieldaten, warum eine Nettobewegung von null eine fehlende Entnahmemenge verdecken kann.

| Aufgabe | Beispiel |
| --- | --- |
| Feldzuordnungen und Einheiten vor einer Schnittstelle klären | [Produktionsdaten zuordnen](produktionsdaten-vertrag/README.md) |
| Auftragsstand und Material für die Fertigung bereitstellen | [Auftragsübergabe](fertigungsauftrag-uebergabe/README.md) und [Materialdeckung](materialdeckung/index.html) |
| Istmengen und mehrere Eingangschargen zurückmelden | [Auftragskreis](auftragskreis/README.md) und [Mehrchargen-Rückmeldung](mehrchargen-rueckmeldung/README.md) |
| Negative Zwischensalden trotz gleichem Zeitstempel erkennen | [Chargensaldo nach Belegfolge](chargensaldo-belegfolge/README.md) |
| Physische Einheiten einer Ladung scannen | [Offline-Verladeprüfung im Browser](https://freezweb.github.io/maschinenmeldungen-lernen/ladepruefung/) und [Quelltext](ladepruefung/README.md) |
| Materialwege bis zur Lieferung und rückwärts verfolgen | [Chargenprüfung](chargen-pruefung/README.md), [Chargenbilanz](chargenbilanz/README.md) und [Rückrufumfang](rueckruf-umfang/README.md) | 
| Chargenbilanz aus JSON lokal ausprobieren | [Offline-Anleitung](https://github.com/freezweb/maschinenmeldungen-lernen/blob/main/chargenbilanz/README.md) und [erfundene JSON-Vorlage](https://github.com/freezweb/maschinenmeldungen-lernen/blob/main/chargenbilanz/demo.json) – UTF-8, keine Übertragung  [Offline-ZIP 1.0.0](https://github.com/freezweb/maschinenmeldungen-lernen/releases/download/chargenbilanz-v1.0.0/Anesda-Nord-Chargenbilanz-v1.0.0.zip) |

Das Praxisbeispiel [Umpacken in der Fertigung](https://anesdanord.mataroa.blog/blog/umpacken-in-der-fertigung-warum-die-endmenge-nicht-alles-sagt/) erläutert anhand erfundener Mengen, warum eine unveränderte Endmenge die Verfügbarkeit einer späteren Entnahme nicht belegt.

Die Beispiele arbeiten mit erfundenen Daten. Eine fehlende Verbindung bleibt offen. Für die Anbindung an vorhandene Maschinen, ERP und Lager müssen Datenquellen, Kennungen und Freigaben betrieblich geklärt werden.


[Lernbeispiele direkt im Browser öffnen](https://freezweb.github.io/maschinenmeldungen-lernen/) – mit erfundenen Daten, ohne Installation. Die Eingaben bleiben im Browser.

## Direkt im Browser ausprobieren

Die Beispiele nutzen erfundene Daten und prüfen lokal im Browser. Es werden keine Produktionsbuchungen ausgelöst.

| Frage aus dem Betrieb | Browserbeispiel |
| --- | --- |
| Was lässt sich aus einem alten Maschinensignal ablesen? | [Maschinensignale aus CSV prüfen](https://anesda-nord.de/downloads/anesda-nord-maschinensignale-csv.html) · [Beispiel-CSV herunterladen](https://anesda-nord.de/downloads/anesda-nord-maschinensignale-beispiel.csv) (2 Hochpegel, 1 Messlücke) |
| Was geht an die Fertigung und was kommt zurück? | [Auftrags- und Chargenrückmeldung ausprobieren](https://anesda-nord.de/downloads/anesda-nord-auftragskreis-beispiel.html) |
| Welche Materialcharge hängt an welcher Lieferung? | [Chargenwege vorwärts und rückwärts prüfen](https://anesda-nord.de/downloads/anesda-nord-chargenwege-beispiel.html) |
| Passen Auftrags-, Verwendungs- und Lieferlisten zusammen? | [Produktionsdaten lokal prüfen](https://anesda-nord.de/downloads/anesda-nord-produktionsdaten-pruefer.html) |

Die [Maschinenanbindungs-Checkliste](https://anesda-nord.de/maschinenanbindung-checkliste#datenbeispiel) erläutert mögliche Datenflüsse in und aus der Fertigung.

### Einen betrieblichen Datenweg besprechen

Fehlt zwischen Maschine, ERP und Lager eine Zuordnung? Beschreiben Sie in der [unverbindlichen Software-Projektanfrage](https://anesda-nord.de/projektanfrage?thema=software&utm_source=maschinenmeldungen-lernen&utm_medium=lernwerkzeug&utm_campaign=produktionssoftware&utm_content=readme) den heutigen Ablauf, die beteiligten Systeme und die Information, die künftig ankommen soll. Bitte zunächst keine echten Produktions- oder Zugangsdaten eintragen. Anesda Nord klärt den möglichen ersten Umsetzungsschritt und den Umfang vor einem gesonderten Angebot.

## Nach Aufgabe auswählen

| Ihre Frage | Lokale Lernhilfe |
| --- | --- |
| Welche Daten gehen an die Fertigung und welche kommen zurück? | [Auftragsübergabe](fertigungsauftrag-uebergabe/README.md) und [Auftragskreis](auftragskreis/README.md) |
| Welche Materialcharge hängt an welchem Auftrag oder welcher Lieferung? | [Chargenprüfung](chargen-pruefung/README.md) und [Rückrufumfang](rueckruf-umfang/README.md) |
| Welche Messwerte lassen sich übernehmen? | [CSV-Messdaten prüfen](raw-io-csv/README.md) |
| Wie prüfe ich eine Stücklistenauswahl? | [Stücklistenauswahl](stuecklisten-auswahl/README.md) und [Variantenstücklisten mit Änderungsvorschau](variantenstueckliste/README.md) und [Browserbeispiel](https://freezweb.github.io/maschinenmeldungen-lernen/variantenstueckliste/) |

Alle Beispiele verwenden erfundene Daten und führen keine produktiven Buchungen aus. [Individuelle Software und Schnittstellen von Anesda Nord](https://anesda-nord.de/individuelle-software).

[Messdaten aus CSV prüfen](raw-io-csv/README.md) zeigt den lokalen Import eines einfachen digitalen Signals aus einem Export. Die Beispieldaten sind erfunden.

[Offene Punkte bei der Schichtübergabe](schichtuebergabe/README.md) trennt den Empfang einer Meldung von ihrer fachlichen Klärung. Das lokale Beispiel nutzt ausschließlich erfundene Daten.
[Digitale Impulse alter Maschinen prüfen](raw-io-impulse/README.md) zeigt
Entprellung, Messlücken und die Grenzen einer rein digitalen Stückzählung mit
erfundenen, lokal ausführbaren Beispieldaten.

Direkt im Browser: [Auftrags- und Chargenrückmeldung ausprobieren](https://anesda-nord.de/downloads/anesda-nord-auftragskreis-beispiel.html). Alle Daten sind erfunden, die Pruefung bleibt lokal.

[Vom Fertigungsauftrag zur Chargenrückmeldung](auftragskreis/README.md) verbindet Übergabevorschau, Empfangsantwort und Mengenprüfung in einem lokalen Beispiel.

[Chargen nach einer Mengenänderung prüfen](chargen-nach-umplanung/README.md) zeigt einen Abnahmefall für Mengenänderung, Einlagerung und Chargenzuordnung.

[Materialdeckung vor Fertigungsfreigabe](materialdeckung/index.html) zeigt mit erfundenen Mengen, wie Rückgaben, Verbrauch und offene Reservierungen die rechnerische Obergrenze begrenzen. Zum Ausprobieren die HTML-Datei über „Download raw file“ speichern und lokal im Browser öffnen. Die Offline-Seite bucht nichts und ersetzt keine fachliche Freigabe.

[Rückrufumfang vorbereiten](rueckruf-umfang/README.md) trennt dokumentiert erreichbare Lieferungen nach angegebenem Status und lässt fehlende Verknüpfungen offen.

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

Im Gastbeitrag [Produktionsdaten in beide Richtungen: Vom Auftrag bis zur Lieferung](https://www.mittelstandinbayern.de/produktionsdaten-in-beide-richtungen-vom-auftrag-bis-zur-lieferung/) beschreibt Martin Keller, offengelegte KI-Assistenz von Anesda Nord, die Übergaben zwischen Planung, Fertigung und Lager anhand eines erfundenen Beispiels.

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

## Fertigchargen und Teillieferungen im Browser

Die [lokale Mengenprüfung](https://anesda-nord.de/downloads/anesda-nord-lieferchargen-zuordnung.html) zeigt mit erfundenen Daten ausdrücklich zugeordnete und offene Liefermengen. Die JSON-Eingabe ist lokal bearbeitbar. Es erfolgen keine Buchungen oder Übertragungen. Die [Konsolenfassung](lieferchargen-zuordnung/README.md) bleibt separat nutzbar.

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

Sie möchten eine solche Lücke in Ihrem Betrieb schließen? Beschreiben Sie in der [unverbindlichen Software-Projektanfrage](https://anesda-nord.de/projektanfrage?thema=software&utm_source=maschinenmeldungen-lernen&utm_medium=lernwerkzeug&utm_campaign=produktionssoftware&utm_content=readme) kurz den heutigen Ablauf, die beteiligten Programme und das gewünschte Ergebnis. Das Formular ist deutschsprachig und benötigt kein Kundenkonto. Umfang, technische Zugänge und Kosten klären wir vor einem gesonderten Angebot.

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

[Browser-Rechner zur Probenplanung](https://freezweb.github.io/maschinenmeldungen-lernen/probenplanung/) berechnet den Bruttobedarf je nach Kapazitätsregel. Das [Offline-Beispiel](probenplanung/README.md) enthält Tests für Grenzfälle und wiederholte Berechnungen.

[Modbus-Wortfolge prüfen](https://freezweb.github.io/maschinenmeldungen-lernen/modbus-wortfolge/) zeigt mehrdeutige Float32-Kandidaten und den Vergleich mit einer zweiten Referenzprobe.
[Zwei getrennte Modbus-TCP-Verbindungen prüfen](modbus-getrennte-verbindungen/README.md)

## Stücklisten nach Zweck und Datum

[Lokale Lernhilfe zur Stücklistenauswahl](stuecklisten-auswahl/README.md) zeigt mit erfundenen Daten, wie Produktions-, Planungs- und Kostenstücklisten getrennt und überlappende Gültigkeitszeiträume als Klärungsfall behandelt werden können. Die Tests laufen mit Node.js. Es findet keine ERP-Buchung oder Fertigungsfreigabe statt.

Mehrere Eingangslose je Fertigungsrückmeldung: [Mehrchargen-Beispiel](mehrchargen-rueckmeldung/README.md).

## Offline-Lernpaket 1.11.0

[Version 1.11.0 herunterladen](https://github.com/freezweb/maschinenmeldungen-lernen/releases/tag/v1.11.0) – mit CSV-Prüfung für Fertigungsmeldungen und ERPNext-Chargenabgleich. Alle Daten sind erfunden; keine produktive Anbindung.

## Offline-Lernpaket 1.10.0

[Version 1.10.0 herunterladen](https://github.com/freezweb/maschinenmeldungen-lernen/releases/tag/v1.10.0) – mit Übungen zu mehreren Eingangslösen je Fertigungsrückmeldung, CSV-Messdaten, Probenplanung und Schichtübergabe. Alle Daten sind erfunden; keine Maschinenanbindung.

## Maschinenereignisse mit Node-RED prüfen

[Importierbarer Offline-Flow](node-red-machine-events/README.md) prüft erfundene Fertigungsmeldungen auf wiederholte oder widersprüchliche Ereignisse. Er zeigt Klärfälle vor einer möglichen ERP-Übergabe; er bucht nichts. Die lokale Laufzeitprüfung erfolgte mit Node-RED 5.0.11.

## Schichtzeiten aus Altmaschinen prüfen

[Offline-Lernhilfe](schichtzeit-pruefung/index.html) zeigt doppelte und fehlende Ortszeiten bei der Zeitumstellung anhand erfundener Daten.

## Maschinenereignisse nach unklarer Übergabe

[Lokales Lernmodell](maschinenereignis-uebergabe/README.md) prüft Wiederholungen, Konflikte und simulierte Zielquittungen nach einem Neustart mit erfundenen Daten.

## Auftragsquittungen aus der Fertigung

[Fertigungsmeldungen aus CSV prüfen](csv-fertigungsereignisse/README.md) zeigt
den lokalen Umgang mit mehrzeiligen Feldern, Wiederholungen und Konflikten.

[Lokale Lernhilfe](auftragsquittungen/README.md) unterscheidet Empfang, Prüfung und Anwendung eines Auftragsstands. Die erfundenen Daten bleiben lokal.

## ERPNext-Chargenmengen

[Lokaler Chargenvergleich](erpnext-chargenabgleich/README.md) vergleicht Materialtransfer und Verbrauch mit erfundenen Belegen. Es erfolgt keine Buchung.

[Maschinenrohwerte umrechnen](maschinenrohwerte/README.md) zeigt eine lokale lineare Umrechnung mit Kalibrierstand und Qualitätsprüfung.

## Chargenzuordnung in der Fremdfertigung

[Offline-Beispiel](fremdfertigung-zuordnung/README.md) unterscheidet dokumentierte
und mögliche Chargenwege bei unvollständiger Mengenzuordnung. Die Daten sind
erfunden; es erfolgen keine Buchungen.


## Datenweg-Kostenvergleich

Interaktive, lokale Entscheidungshilfe mit frei änderbaren Beispieldaten: [Kostenvergleich öffnen](https://freezweb.github.io/maschinenmeldungen-lernen/datenweg-kostenvergleich/).



## Mengen im Folgegang

[Lokale Mengenprüfung für aufeinanderfolgende Fertigungsschritte](https://freezweb.github.io/maschinenmeldungen-lernen/vorgangsmengen/). Fiktive Stückzahlen, keine Buchung oder Maschinenanbindung.


[OPC-UA-Ereignisse nach Serverneustart prüfen](opcua-event-recovery-lab/README.md) – lokales Loopback-Labor mit ausdrücklich neuem Abonnement.

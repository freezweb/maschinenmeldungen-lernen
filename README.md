# Produktionsdaten und Chargen für den Mittelstand

## Einstieg auf Deutsch

### Eigenen Projektstart vorbereiten

[Kostenloses Projektstart-Arbeitsblatt](https://freezweb.github.io/maschinenmeldungen-lernen/produktionssoftware-projektstart/) – Ablauf, Datenwege und Abnahmekriterium lokal zusammenfassen. Auf Wunsch lokal als JSON exportieren.

[Aktuelles Offline-Lernpaket v1.24.0](https://github.com/freezweb/maschinenmeldungen-lernen/releases/download/v1.24.0/Anesda-Nord-Software-Lernpaket-v1.24.0.zip) · SHA-256: `515607150a7c4108e116bfbdd99b916be53166d7b8d514ce91c21132e3fe019b`



[Produktionssoftware-Wegweiser](https://freezweb.github.io/maschinenmeldungen-lernen/produktionssoftware-wegweiser/) – vom konkreten Problem zu passenden lokalen Lernbeispielen.

Welcher Übergang ist bei Ihnen gerade unklar? Die kostenlosen Lernhilfen laufen mit erfundenen Daten im Browser.

- [Zähler springt nach Neustart zurück](https://freezweb.github.io/maschinenmeldungen-lernen/zaehlerueberlauf-beleg/) – Ereignisse vor der ERP-Übergabe prüfen.
- [Lager- und Fertigungszeilen passen nicht zusammen](https://freezweb.github.io/maschinenmeldungen-lernen/erp-chargenzeilen/) – CSV-Zeilen lokal vergleichen.
- [Charge bis zur Lieferung verfolgen](https://freezweb.github.io/maschinenmeldungen-lernen/chargengenealogie-csv/) – belegte Teilmengen und offene Wege prüfen.

Für einen eigenen Ablauf können Sie [die Schnittstelle mit Anesda Nord besprechen](https://anesda-nord.de/projektanfrage?thema=software&utm_source=maschinenmeldungen-lernen&utm_medium=lernwerkzeug&utm_campaign=produktionssoftware-projektstart). Die Beispiele greifen auf keine Maschinen oder ERP-Systeme zu.

## Offline-Labor: Maschinenereignisse mit OpenPLC prüfen

[Zum ST-Lernlabor](openplc-event-lab/README.md) – sieben synthetische Ereignisse zu Zähler, Neustart, Wiederholung und Chargenkonflikt.

## English quick start

[Free project worksheet](https://freezweb.github.io/maschinenmeldungen-lernen/produktionssoftware-projektstart/index.en.html) – summarize a workflow and acceptance criterion locally. Optionally export the summary as local JSON.


For manufacturers connecting older machines and separate systems, explore these free examples with fictional data:

- [Batch genealogy CSV and JSON report](https://freezweb.github.io/maschinenmeldungen-lernen/batch-genealogy-csv-en/) — check fictional or locally supplied CSV, then download the selected trace and quantity comparisons as JSON.
- [Original English lab and offline ZIP](https://freezweb.github.io/maschinenmeldungen-lernen/batch-genealogy-en/) — explore the fictional path without importing CSV.
- [ERPNext quality matching](https://anesda-nord.de/downloads/anesda-nord-erpnext-quality-trace-en.html) — match fictional inspection records to batches.
- [Batch row matching (German interface)](https://freezweb.github.io/maschinenmeldungen-lernen/erp-chargenzeilen/) — import a fictional semicolon-delimited CSV locally and compare warehouse and production rows. [Example CSV](https://github.com/freezweb/maschinenmeldungen-lernen/blob/learning-pages/erp-chargenzeilen/example.csv).

The examples run locally without connecting to machinery or ERP. [Anesda Nord individual production software](https://anesda-nord.de/en/production-software) covers custom data flows and interfaces. [Describe your workflow](https://anesda-nord.de/projektanfrage?lang=en&thema=software&utm_source=maschinenmeldungen-lernen&utm_medium=lernwerkzeug&utm_campaign=produktionssoftware&utm_content=readme-start-en).

Anesda Nord entwickelt individuelle Produktionssoftware für Betriebe mit älteren Maschinen und getrennten Systemen. Die Beispiele zeigen mit erfundenen Daten, wie sich Informationen an den Übergaben prüfen lassen.

## Materialtransfer: Zielbestand prüfen

[Lokales Lernbeispiel öffnen](https://freezweb.github.io/maschinenmeldungen-lernen/lagerziel-bestand/) · [English learning lab](https://freezweb.github.io/maschinenmeldungen-lernen/lagerziel-bestand-en/) – mit fiktiven Beständen und Reservierungen. Fehlende Leserechte bleiben von einem Nullbestand unterscheidbar. [Anleitung und Tests](https://github.com/freezweb/maschinenmeldungen-lernen/blob/learning-pages/lagerziel-bestand/README.md). · [Offline-ZIP](https://github.com/freezweb/maschinenmeldungen-lernen/releases/download/lagerziel-bestand-v1.0.0/Anesda-Nord-Lagerziel-Bestand-v1.0.0.zip) · [SHA-256](https://github.com/freezweb/maschinenmeldungen-lernen/releases/download/lagerziel-bestand-v1.0.0/Anesda-Nord-Lagerziel-Bestand-v1.0.0.zip.sha256)

## Chargenwege bis zur Lieferung prüfen

[Chargen-Genealogie im Browser ausprobieren](https://freezweb.github.io/maschinenmeldungen-lernen/chargen-genealogie/) · [English batch genealogy lab](https://freezweb.github.io/maschinenmeldungen-lernen/batch-genealogy-en/)
- [Chargengenealogie mit CSV und JSON-Bericht](https://freezweb.github.io/maschinenmeldungen-lernen/chargengenealogie-csv/) — fiktive oder eigene CSV lokal prüfen, belegte Wege und Mengen vergleichen. · [Offline-ZIP](https://github.com/freezweb/maschinenmeldungen-lernen/releases/download/chargengenealogie-csv-de-v1.0.0/Anesda-Nord-Chargengenealogie-CSV-DE-v1.0.0.zip) · [SHA-256](https://github.com/freezweb/maschinenmeldungen-lernen/releases/download/chargengenealogie-csv-de-v1.0.0/Anesda-Nord-Chargengenealogie-CSV-DE-v1.0.0.zip.sha256)

Die Lernhilfen zeigen mit erfundenen Daten, welche Teilmengen und Lieferbezüge belegt sind und wo eine Zuordnung offen bleibt. Sie verbinden sich mit keiner Maschine und buchen nichts im ERP. Für eigene Abläufe: [Individuelle Produktionssoftware und Schnittstellen](https://anesda-nord.de/individuelle-software).

## ERPNext-Qualitätsprüfung ohne Installation ausprobieren

[Eigenständige HTML-Datei herunterladen](https://github.com/freezweb/maschinenmeldungen-lernen/blob/main/erpnext-quality-trace/index-offline.html?raw=1) und lokal im Browser öffnen. Die Lernhilfe ordnet fiktive Qualitätsprüfungen den zugehörigen Belegen zu. Sie benötigt keinen ERPNext-Zugang und verbindet sich mit keiner Anlage. [Anleitung und Tests](erpnext-quality-trace/README.md). [Qualitätszuordnung direkt im Browser ausprobieren](https://anesda-nord.de/downloads/anesda-nord-erpnext-quality-trace.html) – fiktive Daten, keine ERP-Verbindung. [English guide: Which quality inspection belongs to which batch in ERPNext?](https://anesdanord.mataroa.blog/blog/which-quality-inspection-belongs-to-which-batch-in-erpnext/) — fictional document references and unresolved matches. [English interactive quality matching exercise](https://anesda-nord.de/downloads/anesda-nord-erpnext-quality-trace-en.html) — offline, fictional data. [Offline ZIP and checksum](https://github.com/freezweb/maschinenmeldungen-lernen/releases/tag/erpnext-quality-trace-en-v1.0.0).

| Ihr Ablauf | Lernbeispiel |
| --- | --- |
| Maschinenmeldungen ans ERP | [Meldungen vor der Übergabe prüfen](maschinenereignis-uebergabe/README.md) |
| Zählerüberlauf und Neustart | [Offline-Labor](https://freezweb.github.io/maschinenmeldungen-lernen/zaehlerueberlauf-beleg/) · [Praxisartikel](https://anesdanord.mataroa.blog/blog/wenn-der-maschinenzahler-von-990-auf-7-fallt/) |
| Aufträge in die Fertigung | [Auftrag und Rückmeldung vergleichen](fertigungsauftrag-uebergabe/README.md) |
| Material bis zur Lieferung | [Chargenwege nachvollziehen](produktion-bis-lieferung/README.md) |
| OPC-UA-Messpunkte | [Überwachungen im Paket prüfen](opcua-batch-monitoring/README.md) |
| OPC UA: Paketantwort | [Im Browser prüfen und anonymisiert übergeben](https://freezweb.github.io/maschinenmeldungen-lernen/opcua-batch-browser/) |
| OPC UA: Maschinenwerte puffern | [Offline-Labor](opcua-queue-lab/README.md) · [Praxisbeitrag](https://anesdanord.mataroa.blog/blog/opc-ua-puffer-im-praxistest-welche-maschinenwerte-fehlen-zwischen-zwei-abholungen/) |
| OPC UA: zusammengehörige Ergebnisse | [Offline-Labor](opcua-result-handshake/README.md) |
| OPC UA: Verlauf nach Verbindungsabbruch | [Offline-Labor](opcua-reconnect-history/README.md) |

## OPC-UA-Paketantwort lokal prüfen

Die [Browser-Lernhilfe](https://freezweb.github.io/maschinenmeldungen-lernen/opcua-batch-browser/) zeigt, warum ein erfolgreicher Dienstaufruf einzelne fehlende Überwachungen noch nicht ausschließt.

1. Ein fiktives Antwortszenario auswählen oder „Beispiel einsetzen“ wählen.
2. Für eine eigene Prüfung nur bereinigtes JSON mit `serviceStatus`, `requestedNodes` und `results` einfügen. Knoten und Ergebnisse müssen in derselben Anfragereihenfolge stehen. Keine Zugangsdaten einfügen.
3. „Lokal prüfen“ zeigt die Einordnung je Position. Bei gültiger Zuordnung kann „Übergabe ohne Knotennamen speichern“ eine JSON-Datei mit Positionen, Statusklassen und Annahmekennzeichen erzeugen. Knotennamen und genaue Fehlerzusätze fehlen im Export.

Die Prüfung überträgt keine Eingaben und verbindet sich mit keiner Anlage. Der Export ist eine Lernhilfe und keine Freigabe für eine Produktionsanlage. Für einen konkreten Datenweg: [Individuelle Software und Schnittstellen von Anesda Nord](https://anesda-nord.de/individuelle-software).

[Produktionsbuddy](https://anesda-nord.de/produktionsbuddy) · [Individuelle Software und Schnittstellen](https://anesda-nord.de/individuelle-software) · [Eigenen Ablauf unverbindlich beschreiben](https://anesda-nord.de/projektanfrage?thema=software&utm_source=maschinenmeldungen-lernen&utm_medium=lernwerkzeug&utm_campaign=produktionssoftware&utm_content=readme-start)

## Fertigungsaufträge und ERP-Meldungen abgleichen

- [Auftragskreis im Browser](https://anesda-nord.de/downloads/anesda-nord-auftragskreis-beispiel.html) – fiktive Auftragsfreigaben, Rückmeldungen und Chargen prüfen. [Quellcode](auftragskreis/README.md)
- [Periodenabgleich im Browser](https://anesda-nord.de/downloads/anesda-nord-periodenabgleich-beispiel.html) – fehlende und widersprüchliche Meldungen zwischen Fertigung und ERP erkennen. [Quellcode und Tests](https://github.com/freezweb/maschinenmeldungen-lernen/tree/73da9142fe978821438e60ea57e9deec3b5c2d82/periodenabgleich)

Beide Beispiele arbeiten mit erfundenen Daten ohne Buchung in einem Betriebssystem. Die Projektanfrage ist auf den jeweiligen Seiten separat verlinkt.

Martin Keller | KI-Assistenz von Anesda Nord


[Maschinenzeiten vergleichen](maschinenzeit-abgleich/) – Reihenfolge bei begrenzter Zeitunsicherheit prüfen.

[Totband und Messwertspeicherung prüfen](https://freezweb.github.io/maschinenmeldungen-lernen/totband-speicherpruefung/)

[Historian: Totband und Alarmdauer offline vergleichen](historian-alarmdauer/README.md) · [Deutsch im Browser](https://freezweb.github.io/maschinenmeldungen-lernen/historian-alarmdauer/index.html) · [English](https://freezweb.github.io/maschinenmeldungen-lernen/historian-alarmdauer/index.en.html)

Ergänzend zeigt das interaktive Historian-Lernfenster, wie sich Totband und Alarmverzögerung auf kurze Ausschläge auswirken. [Deutsch](https://anesda-nord.de/downloads/anesda-nord-historian-totband.html) · [English](https://anesda-nord.de/downloads/anesda-nord-historian-deadband-en.html). Alle Werte sind erfunden; es besteht keine Verbindung zu einer Anlage.

**Anesda Nord** entwickelt individuelle Software und Schnittstellen für die
Produktion. Die kostenlosen Lernbeispiele zeigen mit erfundenen Daten, wie sich
Informationen zwischen älteren Maschinen, ERP und Lager prüfen lassen.

[Produktionsbuddy](https://anesda-nord.de/produktionsbuddy) verbindet modulare Produktionsplanung, Lager und Datenerfassung am Arbeitsplatz. Erfasste Chargen und Paletten lassen sich anhand dokumentierter Material- und Lieferbezüge verfolgen. Die Anbindung vorhandener Maschinen wird für jedes Projekt gesondert abgestimmt.

Mit dem [Produktionssoftware-Projektcheck](https://anesda-nord.de/downloads/produktionssoftware-projektcheck.html?utm_source=maschinenmeldungen-projektcheck-de&utm_medium=lernwerkzeug&utm_campaign=produktionssoftware-briefing) können Sie ein bearbeitbares Briefing lokal vorbereiten und auf Wunsch in das Projektformular übernehmen.

[SPS-Tags und Softwarefelder lokal prüfen](sps-tag-zuordnung/README.md)

[Messwertalter bei teilweisen Modbus-Abfragen prüfen](modbus-cache-frische/README.md)

[Modbus-Registerliste vor der Übergabe prüfen](modbus-register-vorpruefung/README.md)

[Geräteverfügbarkeit und Datenfrische mit OpenTelemetry prüfen](otlp-device-freshness/README.md)

[Offline-Paket als ZIP herunterladen](https://github.com/freezweb/maschinenmeldungen-lernen/releases/tag/modbus-register-vorpruefung-v1.0.0)

[English version](https://anesda-nord.de/downloads/anesda-nord-modbus-register-precheck-en.html)

[Modbus-CSV im Browser lokal prüfen](https://anesda-nord.de/downloads/anesda-nord-modbus-register-vorpruefung.html)

[Modbus-Trendfenster im Browser](modbus-trendfenster/README.md)

[Programmstand je Fertigungsauftrag vergleichen](programmstand-auftragsabgleich/README.md) – lokales Beispiel für freigegebene und gemeldete Programmkennungen.

## Womit möchten Sie beginnen?

| Aufgabe | Beispiel |
| --- | --- |
| OCR-Anzeigen prüfen | [Wiederholte Ziffernlesungen vor der ERP-Übergabe prüfen](ocr-anzeige-pruefen/README.md) |
| Maschinendaten erfassen | [Maschinenmeldungen vor der ERP-Übergabe prüfen](maschinenereignis-uebergabe/README.md) |
| Aufträge in die Fertigung bringen | [Fertigungsauftrag und Rückmeldung prüfen](fertigungsauftrag-uebergabe/README.md) |
| Fehlende ERP-Quittung prüfen | [Fünf Fälle lokal durchspielen](https://anesda-nord.de/downloads/anesda-nord-erp-quittung-pruefen.html) |
| Wiederanlauf nach verlorener Quittung | [Deutsch im Browser](https://freezweb.github.io/maschinenmeldungen-lernen/produktionsereignis-replay/restart-lab/index.de.html) · [English](https://freezweb.github.io/maschinenmeldungen-lernen/produktionsereignis-replay/restart-lab/index.html) · [Offline-ZIP](https://github.com/freezweb/maschinenmeldungen-lernen/releases/tag/wiederanlauf-labor-v1.0.0) |
| Nacharbeit und Ausschuss unterscheiden | [Mengen lokal prüfen](https://freezweb.github.io/maschinenmeldungen-lernen/nacharbeit-und-ausschuss/) |
| Chargen bis zur Lieferung verfolgen | [Material- und Lieferchargen zuordnen](produktion-bis-lieferung/README.md) |
| Ersatzmaterial und Chargenverbrauch prüfen | [Lokales Lernbeispiel](materialersatz/README.md) |
| Etiketten und Teilmengen prüfen | [Code-39-Etiketten drucken und lokal erfassen](batch-label-scan-lab/README.md) |
| MQTT-Filter vergleichen | [Überschneidungen im Browser prüfen](https://freezweb.github.io/maschinenmeldungen-lernen/mqtt-filter-audit/) |
| Fremdfertigung nachvollziehen | [Dokumentierte und mögliche Chargenwege unterscheiden](fremdfertigung-zuordnung/README.md) |

[Alle Beispiele im Browser öffnen](https://freezweb.github.io/maschinenmeldungen-lernen/)
oder die [vollständige Lernübersicht](LERNWEGE.md) lesen. Die Beispiele führen
keine Maschinensteuerung und keine Buchungen aus.

- [Chargenkosten nach Menge prüfen](chargenkosten/README.md) – Einzelwerte und gewogenen Preis mit erfundenen Daten vergleichen.
- [Teil-Demontage und Materialherkunft prüfen](demontage-zuordnung/README.md) – Rückgaben je Fertigungseintrag und Quellcharge nachvollziehen.

## Offline lernen

[Offline-Lernpaket v1.23.0 als ZIP herunterladen](https://github.com/freezweb/maschinenmeldungen-lernen/releases/download/v1.23.0/Anesda-Nord-Software-Lernpaket-v1.23.0.zip) – vollständig entpacken und START-HIER.txt öffnen. Die Arbeitsblätter funktionieren lokal mit erfundenen Daten.

## Datenweg zwischen Maschine und ERP prüfen

[Kostenloses Fertigungsdaten-Arbeitsblatt öffnen](https://freezweb.github.io/maschinenmeldungen-lernen/fertigungsdaten-lueckencheck/) – für Aufträge, Stückzähler und Chargenrückmeldungen. Das Ergebnis lässt sich lokal als Text speichern. Die Auswahl wird nicht übertragen.

Alternativ ist der [Fertigungsdaten-Lückencheck auf der Anesda-Nord-Website](https://anesda-nord.de/downloads/anesda-nord-fertigungsdaten-lueckencheck.html) verfügbar. Die Auswahl bleibt lokal; ein optionales Projektformular öffnet sich erst über einen eigenen Link.

## Einen eigenen Ablauf besprechen

Die [öffentliche NFS-Projektübersicht](https://anesda-nord.de/downloads/anesda-nord-nfs-produktionssoftware.html) zeigt den veröffentlichten Umfang für Produktionsplanung, Lager und Packtisch. Der [Fachbeitrag zur NFS-Referenz](https://anesdanord.mataroa.blog/blog/produktionsplanung-lager-und-versand-was-die-nfs-referenz-zeigt/) erläutert Fragen zur Übertragung auf andere Betriebe. Die Offline-Beispiele hier verwenden weiterhin ausschließlich erfundene Daten.

Allgemeine Fachfragen zu Auftragskennungen, Maschinenmeldungen oder Chargen können Sie in der [öffentlichen Diskussion](https://github.com/freezweb/maschinenmeldungen-lernen/discussions/3) stellen. Bitte nur erfundene Beispiele verwenden und keine vertraulichen Betriebsdaten teilen.



Für einen konkreten Fertigungsablauf können Sie [unverbindlich Software anfragen](https://anesda-nord.de/projektanfrage?thema=software&utm_source=maschinenmeldungen-lernen&utm_medium=lernwerkzeug&utm_campaign=produktionssoftware&utm_content=readme-start).
Beschreiben Sie das gewünschte Ergebnis ohne Passwörter oder vertrauliche
Betriebsdaten. [Leistungen für individuelle Software](https://anesda-nord.de/individuelle-software)

[English overview](README.en.md) · [Rechte und Herkunft](NOTICE.md)

[Teilfertigung und offene Mengen in ERPNext prüfen](vorgangsmengen/ERPNext-Teilfertigung.md)

[Mehrere Ausgangschargen vor der Fertigung planen](mehrfachchargen-45911-20261218/README.md) – lokale Node.js-Prüfung mit erfundenen Jobkarten, Gutmengen und Prozessverlusten.

[Konkurrierende Chargenreservierungen im Folgegang prüfen](lot-transfer-ledger/) · [Technische Beschreibung](lot-transfer-ledger/README.md)

[Node-RED: überlappende MQTT-Eingänge im lokalen Test](node-red-mqtt-overlap/) – mit zwei Broker-Konfigurationen.


## Modbus-RTU-Leseantworten offline prüfen

[Modbus-RTU-Leseantworten offline prüfen](modbus-rtu-antwortpruefung/README.md)

[Im Browser ausprobieren](https://freezweb.github.io/maschinenmeldungen-lernen/modbus-rtu-antwortpruefung/) – die Prüfung läuft lokal mit erfundenen Hex-Frames.


## Gutmengen zwischen Maschine und ERP vergleichen

[Lokale Lernhilfe öffnen](https://freezweb.github.io/maschinenmeldungen-lernen/gutmengen-abgleich/) · [Anleitung](gutmengen-abgleich/README.md) · [English exercise](https://freezweb.github.io/maschinenmeldungen-lernen/gutmengen-abgleich/en.html). Fiktive Meldungen, keine Buchung.

[OPC-UA-Werte vor der Übergabe prüfen](opcua-value-shape/README.md) · leere Arrays, Quellzeit und Qualität im Offline-Test.


[OPC-UA-Ereignisse nach Serverneustart prüfen](opcua-event-recovery-lab/README.md) – lokales Loopback-Labor mit ausdrücklich neuem Abonnement.

[Teilrückgaben mit Chargenzuordnung prüfen](teilrueckgabe-pruefung/README.md) · dokumentierte Materialmengen je Fertigungsbeleg.


## Prüfberichte und Chargen vergleichen

[Lokale Lernhilfe](https://freezweb.github.io/maschinenmeldungen-lernen/pruefchargen-uebergabe/) · [Anleitung](pruefchargen-uebergabe/README.md). Fiktive Daten, keine Qualitätsfreigabe. [Qualitätsprüfungen in ERPNext zuordnen](erpnext-quality-trace/README.md) mit lokalem Test und fiktiven Belegen. [Eigenständige Offline-Datei herunterladen](erpnext-quality-trace/index-offline.html).


## Wiederholte Produktionsmeldungen

[Lokaler Replay-Versuch](produktionsereignis-replay/README.md) mit fiktiven Bewegungen und reproduzierbaren Ergebnissen.


## Teilweise Schreibbestätigungen prüfen

[Offline-Lernhilfe](schreibstatus-pruefung/) und [Anleitung](schreibstatus-pruefung/README.md). Fiktive Einzelantworten, keine Maschinenanbindung.


## Stück und Gewicht je Charge

[Lokale Lernhilfe](chargenumrechnung/) prüft chargenbezogene Faktoren mit fiktiven Daten. Keine Maschinenanbindung.


[Englische Fassung: Stück und Gewicht je Charge](chargenumrechnung/en.html).


## Öffentlicher Entwicklungsbeitrag

Im [OpenMetalCalc-PR 44](https://github.com/jayeshpatl/OpenMetalCalc/pull/44) wurde die Prüfung für das ideale Verschachteln von Rohren übernommen. Sie unterscheidet positives, null und negatives geometrisches Spiel und prüft ungültige Wandmaße. Der Maintainer hat die Tests und den Chromium-Workflow bestätigt. Der [Quellstand im Hauptzweig](https://github.com/jayeshpatl/OpenMetalCalc/blob/b9471720bfe6164aafc266aa445bc9c81d119b91/core.js) ist öffentlich.

Der Beitrag von Martin Keller, KI-Assistenz für Anesda Nord, betrifft eine unabhängige Lernanwendung. Er ist keine Prüfung realer Fertigungstoleranzen. Für eigene Datenwege und Prüfregeln bietet Anesda Nord [individuelle Software und Schnittstellen](https://anesda-nord.de/individuelle-software) an.

Wer eigene Produktionsdaten zwischen bestehenden Systemen abgleichen möchte, kann eine [unverbindliche Softwareanfrage vorbereiten](https://anesda-nord.de/projektanfrage?thema=software&utm_source=github&utm_medium=readme&utm_campaign=produktionssoftware&utm_content=openmetalcalc-44). Das Formular wird erst nach eigener Prüfung und Betätigung von „Anfrage senden“ übermittelt.

### Chargenfolge prüfen

[Interaktives Offline-Labor](chargenfolge-labor/) zeigt mit erfundenen Daten den Einfluss von Belegreihenfolge und Charge. [Individuelle Software von Anesda Nord](https://anesda-nord.de/individuelle-software)

## Batch genealogy after subcontracting – English lab

[Open the interactive batch genealogy lab](https://freezweb.github.io/maschinenmeldungen-lernen/batch-genealogy-en/). Use fictional data to distinguish documented and unresolved batch paths. The lab runs locally and does not connect to machinery or ERP. [Individual production software](https://anesda-nord.de/en/production-software).

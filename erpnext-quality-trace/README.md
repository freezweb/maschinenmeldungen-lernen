# Qualitätsprüfungen zur Chargenspur zuordnen

Lokale Lernhilfe von Anesda Nord für Fertigung und Qualität. Sie zeigt, wie ein getrenntes System Qualitätsprüfungen an Materialbewegungen zuordnen kann. Alle Testdaten sind erfunden. Es wird kein ERP verbunden und keine Qualitätsfreigabe erteilt.

## Beispiel

Eine Altmaschine meldet eine Bewegung für Auftrag und Charge. Im ERP liegt eine Prüfung zu einem Beleg. Für eine belastbare Zuordnung müssen Belegart, Belegnummer, Artikel und Charge zusammenpassen. Fehlt ein Merkmal, bleibt die Zuordnung offen. Mehrere Prüfungen bleiben einzeln sichtbar, einschließlich ihres gespeicherten Status und Dokumentstatus. Ein verknüpfter Prüfbericht ist keine Freigabe der gesamten Menge.

## Lokal prüfen

Mit Node.js 18 oder neuer `node --test quality-trace.test.cjs` ausführen. `quality-trace.cjs` enthält ausschließlich das isolierte Zuordnungsmodell. Das Modell berücksichtigt keine Berechtigungen, Mengenaufteilungen oder zeitlichen Freigaberegeln und ist kein produktiver ERPNext-Bericht.

## Im Browser ausprobieren

Die Datei `index.html` lokal öffnen. Das Beispiel prüft bearbeitbares JSON mit erfundenen Bewegungen und Prüfungen direkt im Browser. Es überträgt oder speichert keine Eingaben. Die Darstellung ist auf 10.000 Einträge je Liste und 100.000 mögliche Paarungen begrenzt. Die Tests für Modell und Oberfläche laufen mit `node --test quality-trace.test.cjs quality-trace-ui.test.cjs`.

Die eigenständige [Offline-Datei](index-offline.html) kann heruntergeladen und ohne Installation im Browser geöffnet werden. Sie enthält die gesamte Prüflogik und benötigt keinen Server. Nur ein bewusst betätigter externer Link öffnet eine andere Website. Mit `node build-offline.cjs` wird sie aus den Quellen erstellt, mit `node build-offline.cjs --check` auf Übereinstimmung geprüft.

[Praxisbeispiel zur Zuordnung von Qualitätsprüfung und Charge](https://anesdanord.mataroa.blog/blog/welche-qualitatsprufung-gehort-zu-welcher-charge-in-erpnext/) erläutert, warum gleiche Chargennummern allein keine Belegzuordnung oder Mengenfreigabe beweisen.

## Quellenstand

In ERPNext version-16 enthält der [Traceability-Report](https://github.com/frappe/erpnext/blob/version-16/erpnext/stock/report/serial_no_and_batch_traceability/serial_no_and_batch_traceability.py) Chargen- und Belegreferenzen. Die [Quality-Inspection-Definition](https://github.com/frappe/erpnext/blob/version-16/erpnext/stock/doctype/quality_inspection/quality_inspection.json) definiert unter anderem `reference_type`, `reference_name`, `item_code`, `batch_no` und `status`. Im geprüften Report-Quelltext wurde keine direkte Quality-Inspection-Verknüpfung gefunden. Das ist eine begrenzte Quelltextprüfung, keine Aussage über jede Installation oder Erweiterung.

Vor einer echten Umsetzung sind Versionsstand, Dokumentstatus, Benutzerrechte, Belegzeilen, Teilmengen und mehrere Prüfungen zu klären. Der [Feature-Wunsch zu Prüfverweisen](https://github.com/frappe/erpnext/issues/49602) beschreibt den Bedarf unabhängig von diesem Beispiel.

Wer den eigenen Datenweg zwischen Maschine, Prüfung und ERP klären möchte, kann eine [unverbindliche Softwareanfrage vorbereiten](https://anesda-nord.de/projektanfrage?beispiel=charge&thema=software&utm_source=github&utm_medium=readme&utm_campaign=produktionssoftware&utm_content=erpnext-quality-trace). Es wird erst nach eigener Prüfung und Betätigung des Sendebuttons eine Anfrage übermittelt.

Martin Keller · offengelegte KI-Assistenz für Anesda Nord

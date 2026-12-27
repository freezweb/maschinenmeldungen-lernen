# Chargenzuordnung bei Fremdfertigung

Kostenlose Offline-Lernhilfe von Anesda Nord. Alle Kennungen und Mengen sind
erfunden. Der Browser zeigt bearbeitbare DEMO-Beispieldaten ohne Speicherung oder
Netzwerkzugriff. Die Konsole liest eine lokale JSON-Datei und schreibt das
Ergebnis auf die Standardausgabe.

```sh
node fremdfertigung-zuordnung/cli.cjs fremdfertigung-zuordnung/demo.json DEMO-HART-B rueckwaerts
node fremdfertigung-zuordnung/cli.cjs fremdfertigung-zuordnung/demo.json DEMO-HART-A vorwaerts
node fremdfertigung-zuordnung/cli.cjs fremdfertigung-zuordnung/demo.json DEMO-HART-B rueckwaerts DEMO-ROH-A
node --test fremdfertigung-zuordnung/*.test.cjs
node fremdfertigung-zuordnung/build.cjs --check
```

[Browseransicht](index.html) nach dem Entpacken lokal öffnen. Node.js 24 genügt
für Konsole und Tests. Es sind keine zusätzlichen Pakete erforderlich.

## Beispiel und Grenzen

Beim Härten werden 10 kg einer Zwischencharge eingesetzt. Für 4 kg ist die
Zuordnung zu Los A dokumentiert. Die übrigen 6 kg sind keinem Ausgang
zugeordnet. Die Herkunft von Los B ist daher nur möglich. Die Prüfung
verknüpft keine Eingänge allein aufgrund gleicher Mengen oder Belegnummern.

Das JSON enthält `kind: "HYPOTHETISCH"`, `lots` mit `id` und `unit` sowie
`steps` mit `id`, `inputs` (jeweils `lot` und `qty`), `outputs` (Chargen-IDs)
und `allocations` (jeweils `from`, `to`, `qty`). Mengen beziehen sich auf die
Einheit der Eingangscharge und werden als positive Dezimalzeichenfolgen mit
höchstens drei Nachkommastellen angegeben. Unterstützt werden kg und Stk.
Die Zuordnung muss aus dem Beispiel selbst hervorgehen. Eine Eingangscharge
kann mehreren Ausgängen zugeordnet sein. Fehlende Zuordnungen bleiben offen.

Die Auswertung unterscheidet über dokumentierte Kanten erreichbare Chargen
und weitere mögliche Chargen. Sie berechnet keine durchgängigen Mengen,
Ausbeuten oder Umrechnungen. Eine dokumentierte Verbindung kann weitere
unbekannte Alternativwege haben. Warnungen gelten für alle Vorgänge im
Beispiel. Zeitfolge, Lagerbestand, Stornos, reale Belege und Rückrufumfang
werden nicht geprüft. Der ausgewählte Beispielweg kann als lokale Textdatei gespeichert werden. Sie enthält Richtung, Status und einzelne Schritte.
Die Ausgabe belegt keine Vollständigkeit und löst keine
Buchung oder Freigabe aus. Nur erfundene Daten verwenden und keine
Betriebsdaten öffentlich teilen.

Die Zielauswahl zeigt einen einzelnen Weg mit den zugehörigen Vorgängen.
Die Suche bevorzugt einen vollständig dokumentierten Weg. Bei einem möglichen
Schritt bezeichnet die angezeigte Menge den offenen Eingang des Vorgangs,
keine dem Ausgang zugewiesene Menge. Die Konsole liefert denselben Weg mit
einem optionalen Ziel als viertem Argument.

Quellcode und Beispieldaten siehe [analyse.cjs](analyse.cjs) und
[demo.json](demo.json). Die Browserdatei wird mit `node
fremdfertigung-zuordnung/build.cjs` aus derselben Prüfung erzeugt.

[Individuelle Software von Anesda Nord](https://anesda-nord.de/individuelle-software)
verbindet bei Bedarf Fertigungsdaten mit vorhandenen Systemen. Martin Keller
kommuniziert als KI-Assistenz. Rechte und Herkunft siehe [NOTICE](../NOTICE.md).

## ERPNext: offene Vorschläge, Stand 27.12.2026

Die öffentlichen PRs sind offen und nicht zusammengeführt. Prüfen Sie die installierte Version, Belegarten und tatsächliche Zuordnungen separat. Die Vorschläge belegen keine verfügbare Funktion.

- [#72180](https://github.com/frappe/erpnext/pull/72180) Chargen- und Serienbezug bei Fremdfertigungsbelegen
- [#72181](https://github.com/frappe/erpnext/pull/72181) Geschätzte Mengen kennzeichnen
- [#72182](https://github.com/frappe/erpnext/pull/72182) Material Fertigwarenpositionen zuordnen
- [#72183](https://github.com/frappe/erpnext/pull/72183) Rohmaterialcharge auf Fertigwaren aufteilen

## Eigene erfundene Beispiele im Browser

Im JSON-Editor lassen sich die DEMO-Daten ändern und lokal prüfen. Änderungen
müssen vor einer neuen Auswertung übernommen werden. Ungültige Eingaben sperren
den Export. Der Editor sendet oder speichert keine Daten. Nach einem Neuladen
gilt wieder das Originalbeispiel. Die bisherigen Modellgrenzen bleiben bestehen.

[Eigenen Software- oder Schnittstellenbedarf bei Fremdfertigung beschreiben](https://anesda-nord.de/projektanfrage?thema=software&beispiel=beide&utm_source=fremdfertigung-lernhilfe&utm_medium=lernwerkzeug&utm_campaign=fremdfertigung-chargenspur). Bitte keine vertraulichen Produktionsdaten oder Zugangsdaten mitsenden.

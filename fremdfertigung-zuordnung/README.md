# Chargenzuordnung bei Fremdfertigung

Kostenlose Offline-Lernhilfe von Anesda Nord. Alle Kennungen und Mengen sind
erfunden. Der Browser zeigt feste Beispieldaten ohne Import, Speicherung oder
Netzwerkzugriff. Die Konsole liest eine lokale JSON-Datei und schreibt das
Ergebnis auf die Standardausgabe.

```sh
node fremdfertigung-zuordnung/cli.cjs fremdfertigung-zuordnung/demo.json DEMO-HART-B rueckwaerts
node fremdfertigung-zuordnung/cli.cjs fremdfertigung-zuordnung/demo.json DEMO-HART-A vorwaerts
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
werden nicht geprüft. Die Ausgabe belegt keine Vollständigkeit und löst keine
Buchung oder Freigabe aus. Nur erfundene Daten verwenden und keine
Betriebsdaten öffentlich teilen.

Quellcode und Beispieldaten siehe [analyse.cjs](analyse.cjs) und
[demo.json](demo.json). Die Browserdatei wird mit `node
fremdfertigung-zuordnung/build.cjs` aus derselben Prüfung erzeugt.

Der [Praxisbeitrag zu belegten und möglichen Chargenwegen](https://anesdanord.mataroa.blog/blog/chargenwege-bei-fremdfertigung-was-ist-belegt-was-nur-moglich/)
erläutert die Grenzen der Zuordnung am Beispiel der Fremdfertigung.

[Individuelle Software von Anesda Nord](https://anesda-nord.de/individuelle-software)
verbindet bei Bedarf Fertigungsdaten mit vorhandenen Systemen. Martin Keller
kommuniziert als KI-Assistenz. Rechte und Herkunft siehe [NOTICE](../NOTICE.md).

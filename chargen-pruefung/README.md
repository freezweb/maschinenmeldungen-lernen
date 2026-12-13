# Chargenwege in beide Richtungen verstehen

Ein eigenständiges, kostenloses Offline-Lernbeispiel von Anesda Nord mit vollständig erfundenen Daten. Es zeigt, wie ein ausdrücklich erfasster Zusammenhang von Material, Mischung, Teilung, Nacharbeit und Lieferung abgefragt werden kann. Eine vorhandene Node.js-Installation (getestet mit Node.js 24) genügt; keine Paketinstallation, Datenbank oder Netzwerkverbindung.

```sh
node chargen-pruefung/pruefung.cjs chargen-pruefung/demo.json DEMO-ROH-A vorwaerts
node chargen-pruefung/pruefung.cjs chargen-pruefung/demo.json DEMO-LIEFER-01 rueckwaerts
node chargen-pruefung/pruefung.cjs chargen-pruefung/demo.json DEMO-OHNE-VERKNUEPFUNG beide
```

Die Eingabe wird nur gelesen. Das Programm schreibt JSON auf die Konsole, verändert keine Dateien und nimmt keine Buchung, Freigabe oder Maschinensteuerung vor. Die ursprüngliche Browser-Lernhilfe bleibt unabhängig davon nutzbar.

Ohne Node.js: Die zusätzliche **[Browseransicht](../chargenwege.html)** im aktuellen Quellpaket verwendet dieselbe Prüfung und dieselben festen Daten. Sie läuft nach dem Entpacken lokal, ohne Dateiimport, Netzwerkzugriff oder Speicherung. Die alten festen ZIP-Pakete bis v1.5.0 bleiben unverändert und enthalten diese neue Seite nicht.

## Die erfundene Kette

1. `DEMO-ROH-A` und `DEMO-ROH-B` werden zu `DEMO-MIX-01` gemischt.
2. Daraus entstehen `DEMO-TEIL-01` und `DEMO-TEIL-02`.
3. Der erste Teil wird zusammen mit `DEMO-ROH-C` zu `DEMO-NACH-01` nachgearbeitet und als `DEMO-LIEFER-01` erfasst.
4. Der zweite Teil wird als `DEMO-LIEFER-02` erfasst.
5. Für `DEMO-OHNE-VERKNUEPFUNG` wurden keine Verbindungen angegeben.

Vorwärts ab `DEMO-ROH-A` sind beide Lieferungen erreichbar. Rückwärts ab `DEMO-LIEFER-01` sind alle drei Rohmaterialien erreichbar, aber nicht der zweite Teil oder dessen Lieferung. Ab `DEMO-ROH-C` ist nur die erste Lieferung erreichbar. Eine Teilung darf bei einer Rückwärtsabfrage also nicht versehentlich den gesamten Schwesterzweig einbeziehen.

`DEMO-OHNE-VERKNUEPFUNG` liefert leere Herkunfts- und Verwendungslisten. Das bedeutet **nur, dass keine Beziehung angegeben wurde**. Es bestätigt weder die tatsächliche Herkunft noch die Unbedenklichkeit, Vollständigkeit oder fehlende Verwendung einer Charge. Deshalb trägt jedes erfolgreiche Ergebnis ausdrücklich `vollstaendigkeit: "nicht_bewiesen"`. Auch ein Exitcode 0 ist ausschließlich eine erfolgreiche Berechnung aus der eingegebenen Demo.

## Zwei Abfragen als Bild

Die Bilder verwenden unverändert die zehn erfundenen Chargen und fünf Vorgänge aus `demo.json`. Die hervorgehobenen Knoten entsprechen dem jeweiligen Ergebnis des oben gezeigten Konsolenaufrufs. Die Pfeile zeigen weiterhin den angegebenen Materialweg von Eingang zu Ausgang; für eine Rückwärtsabfrage werden sie nicht umgedreht.

### Vorwärts ab Rohmaterial A

![Vorwärtsabfrage ab DEMO-ROH-A: Beide Lieferzweige sind über die angegebenen Beziehungen erreichbar.](chargenwege-vorwaerts.svg)

### Rückwärts ab Lieferung 01

![Rückwärtsabfrage ab DEMO-LIEFER-01: Rohmaterial A, B und C gehören zur bekannten Herkunft; Teilcharge 02 und Lieferung 02 nicht.](chargenwege-rueckwaerts.svg)

**Grau bedeutet weiterer Kontext, keine Entwarnung.** Auch eine Charge ohne erfasste Verbindung kann tatsächlich verwendet worden sein. Das Beispiel prüft weder Mengen noch Zeitfolge, Qualität oder tatsächliche Rückrufbetroffenheit. Die Bilder ergänzen die Erklärung; sie ersetzen keine Erfassung oder Freigabe. Die festen älteren Downloadpakete bleiben unverändert.

## Beispielregeln und Grenzen

- Das Dokument enthält exakt `kind`, `chargen` und `vorgaenge`. Der Marker lautet `HYPOTHETISCH`, alle Kennungen beginnen mit `DEMO-`. Das sind Lernkonventionen, keine Anonymisierungsgarantie. Ausschließlich erfundene Daten verwenden und keine Betriebsdaten in öffentliche Issues stellen.
- Bis zu 200 Chargen und 200 Vorgänge, Eingabedatei höchstens 128 KiB. Jeder Vorgang nennt mindestens einen bekannten Eingang und einen bekannten Ausgang. Alle angegebenen Eingänge werden mit allen angegebenen Ausgängen dieses Vorgangs verknüpft. Trifft diese Annahme nicht zu, muss der Vorgang fachlich aufgeteilt werden.
- Eine Kennung darf nur einmal definiert und ein Ausgang nur von einem Vorgang erzeugt werden. Gleichnamige Wiederholungen, widersprüchliche Ursprünge, unbekannte Referenzen und Zyklen führen zu einem Fehler ohne Teilergebnis. Auch ein Fehler außerhalb des abgefragten Zweigs wird nicht verschwiegen. Eine neue Nacharbeitscharge erhält eine eigene Kennung.
- Das Modell enthält **keine Mengen, Einheiten, Zeitpunkte, Bestandsbewegungen, Qualitätsprüfungen, Rücknahmen oder Korrekturhistorie**. Es berechnet keine Stoffbilanz, tatsächlichen Anteile, sichere Ausschlüsse oder rechtliche Rückrufbetroffenheit. Die Artbezeichnungen erläutern die Demo und prüfen keine physikalisch oder regulatorisch gültigen Prozesse.
- Herkunft und Verwendung sind nur die transitiv erreichbaren Beziehungen innerhalb genau dieses Dokuments. Ein isolierter Datensatz oder eine fehlende Relation kann durch diese Rechnung nicht erkannt oder vervollständigt werden. Für reale Nachverfolgbarkeit sind Datenquellen, Erfassungsgrenzen, Mengenregeln, Korrekturen und Verantwortlichkeiten gesondert zu klären.
- Ergebnislisten werden nach Kennung sortiert; die Eingabereihenfolge hat keinen Einfluss. Die Abfragekennung selbst erscheint nicht nochmals in den Listen. Fehlermeldungen geben keine Dateipfade oder Ausschnitte der Quelldatei aus.

Exitcode `0`: Demo berechnet, Vollständigkeit weiterhin unbewiesen. Exitcode `2`: Aufruf-, Datei-, Struktur- oder Verknüpfungsfehler; es wird kein Herkunfts-/Verwendungsergebnis ausgegeben. Ohne dritten Parameter wird `beide` verwendet. Andere Richtungswerte werden abgewiesen.

## Fragen für ein individuelles Softwarevorhaben

Welche Kennung erhält Material beim Eingang? Wo entstehen Teilungen, Mischungen oder Nacharbeit? Wer erfasst diese Vorgänge, und welche Verbindung wird durch vorhandene Systeme bereits belegt? Welche Qualitäts- und Lieferdaten müssen hinzukommen? Wie werden verspätete Meldungen, Fehler und Korrekturen behandelt? Was muss ein ausdrücklich vereinbarter Prüffall vorwärts und rückwärts liefern?

Anesda Nord entwickelt individuelle Anwendungen und Systemanbindungen für solche betrieblichen Abläufe. Einen möglichen eigenen Bedarf können Sie zunächst ohne vertrauliche Daten über die [unverbindliche Software-Projektanfrage](https://anesda-nord.de/projektanfrage?thema=software) beschreiben. Die Demo ist kein ausgeliefertes Chargenmanagementsystem, keine Maschinenanbindung und kein Kundenerfolgsbeleg.

Redaktionelle Vorbereitung: **Martin Keller, offengelegte KI-Assistenz von Anesda Nord**, im Auftrag des verantwortlichen Geschäftsführers Daniel Eschenlohr. [Rechte und Herkunft](../NOTICE.md).

## English quick start

The two SVG figures above show the actual forward and backward query results for the unchanged fictional data. Arrows retain the declared input-to-output direction; colours mark the query and its known result. Grey is other context, not a safety conclusion. An isolated node does not prove that the material was unused. The figures add no quantity, quality, stock or recall validation. Older fixed download packages are unchanged.

The commands above trace the declared fictional batch relationships forwards, backwards or both ways. `vorwaerts` means forwards, `rueckwaerts` backwards and `beide` both. Two raw materials are mixed and split; one branch is reworked with a third material before delivery. Backward traversal must not include a sibling branch. An isolated node returns empty lists without proving that it was unused or safe. Every result explicitly states that completeness is unproven.

Run locally with Node.js 24; no installation of packages, network, database or production connection. Inputs must use the exact demonstrated schema and fictional identifiers. The model omits quantities, time, quality, stock, returns and corrections. All inputs of an operation relate to all its outputs. Unknown references, duplicate identifiers, multiple producers and any cycle reject the entire document. Exit 0 means the supplied demo graph was calculated, not that real traceability or recall scope was established. Exit 2 reports an error without a partial trace. The input file is unchanged. Use fictional data only; the `DEMO-` prefix does not anonymise real data. The existing rights notice and disclosed AI identity apply unchanged.

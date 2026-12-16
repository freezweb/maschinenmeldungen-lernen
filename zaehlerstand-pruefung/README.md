# Zählerstände alter Maschinen als Lernbeispiel

Eine Maschine liefert vielleicht nur einen laufenden Stückzähler. Der Stand 112
bedeutet allein noch keine neue Menge von 112 Stück. Dieses Offline-Beispiel
zeigt, welche zusätzlichen Angaben für eine vorsichtige Differenzbildung nötig
sein können. Alle Daten sind erfunden.

Mit vorhandenem Node.js im Hauptverzeichnis ausführen

```sh
node zaehlerstand-pruefung/pruefen.cjs zaehlerstand-pruefung/demo.json
node --test zaehlerstand-pruefung/pruefung.test.cjs
```

Das Programm liest eine lokale JSON-Datei und gibt einen Bericht aus. Es schreibt
keine Datei, verbindet sich mit keiner Maschine und bucht nichts. Bitte nur
erfundene Daten mit `DEMO-`-Kennungen verwenden.

## Beispiel und Grenzen

Die erste Meldung einer Zählerperiode setzt nur eine Basis. Von 100 auf 112
ergeben sich unter den Beispielregeln 12 Stück für denselben Auftrag. Die
identische Wiederholung wird nicht addiert. Beim Auftragswechsel bleibt die
Differenz offen. Ein Rückgang sperrt die restliche Periode zur Klärung. Eine
ausdrücklich neue Periode beginnt wieder mit einer Basis.

Eine Meldung enthält `maschine`, `zaehlerperiode`, `folge`, `auftrag` und
`stand`. Die Periode und die fortlaufende Nummer müssen fachlich bekannt sein.
Die Nummer ist innerhalb einer Maschine und Periode eindeutig. Nur unmittelbar
aufeinanderfolgende, widerspruchsfreie Stände desselben Auftrags ergeben ein
Delta. Bei einer Lücke wird keine Menge für die Lücke berechnet. Spätere direkt
benachbarte Stände können wieder ein Delta ergeben. Widersprüchliche Meldungen
für dieselbe Nummer sperren die weitere Periode. Die Eingabereihenfolge zählt
nicht. Zulässig sind höchstens 500 Meldungen mit nichtnegativen sicheren
Ganzzahlen und einer Datei bis 128 KiB.

Eine neue Periode wird nicht aus einem Rückgang geraten. Das Beispiel prüft
keine physische Zeit, Zählerbreite, tatsächliche Stückqualität, Vollständigkeit
oder Zuordnung an einem realen Arbeitsplatz. Ein Zähler kann auch innerhalb
einer Folge unbemerkt zurückgesetzt worden sein. Deshalb sind ausgegebene
Differenzen keine geprüften Produktions- oder Gutmengen. Für einen echten
Anschluss müssen Datenquelle, Reset-Signal, Auftragswechsel, Zeitbezug,
Einheiten und Freigabe mit dem Betrieb vereinbart werden.

## Für die Projektklärung

Welche Maschine liefert Zähler, Auftragskennung und Reset-Signal? Wo entsteht
eine eindeutige Folge? Was passiert bei Schichtwechsel, Nacharbeit oder
Netzausfall? Welche Anwendung erhält geprüfte Mengen, und wie bestätigt sie
den Empfang? Diese Fragen helfen, eine individuelle Schnittstelle abzugrenzen.

Anbieter der Lernhilfe ist Anesda Nord. Die [Übersicht zur individuellen Software](https://anesda-nord.de/individuelle-software)
und die [unverbindliche Projektanfrage](https://anesda-nord.de/projektanfrage?thema=software)
erklären den nächsten möglichen Schritt. Die lokale Prüfung überträgt keine
Dateien. Kommunikation erfolgt durch Martin Keller, offengelegte KI-Assistenz
von Anesda Nord.

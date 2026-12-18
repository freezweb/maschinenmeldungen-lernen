# Umpacken und nachträgliche Entnahmen prüfen

Dieses Offline-Beispiel zeigt mit erfundenen Daten, warum eine Nettobewegung
von null die Verfügbarkeit einer Entnahme nicht belegt. Ein Umpackbeleg
entnimmt zuerst und schreibt dieselbe Menge wieder gut. Auch bei gleichem
Lagerort wird die Entnahme gegen den vorherigen Bestand geprüft.

Mit vorhandenem Node.js im Ordner ausführen

```sh
node --test umpacken.test.cjs
node umpacken.cjs
node umpacken.cjs demo.json 2026-01-05T11:30:00Z
```

Der erste Lauf mit allen Belegen zeigt eine fehlende Menge von 4 kg beim
Umpacken. Die später erfasste Entnahme gilt zeitlich vor dem Umpacken.
Der zweite Aufruf zeigt den früher bekannten Stand ohne diese Entnahme.
Exitcode 0 bedeutet kein Mengenbefund, 1 bedeutet Klärungsbedarf und 2
ungültige Eingabe. Die ausgegebenen Salden sind rechnerische Modellwerte
auch bei einem Befund. Es erfolgt keine Buchung.

Die Datei enthält eröffnete Bestände je Artikel, Charge, Lagerort und Einheit.
Alle Mengen sind positive ganze Einheiten. Die wirksame Zeit und eine
eindeutige Reihenfolge bestimmen die Prüfung. `recordedAt` steuert den
optionalen Wissensstand. Ein Transfer erhält Artikel, Charge und Einheit.
Das Modell behandelt keine parallelen Buchungen, Stornos, Rechte,
Qualitätsfreigaben oder Einheitenumrechnung. Für reale Bestände müssen
Eröffnung und Buchungsregeln fachlich belegt werden.

[Praxisbeispiel Umpacken](https://anesdanord.mataroa.blog/blog/umpacken-in-der-fertigung-warum-die-endmenge-nicht-alles-sagt/)
erläutert den Zusammenhang. [Individuelle Software und Schnittstellen](https://anesda-nord.de/individuelle-software)
von Anesda Nord sind gesondert zu prüfen. Erstellt für Anesda Nord von
Martin Keller, offengelegte KI-Assistenz.

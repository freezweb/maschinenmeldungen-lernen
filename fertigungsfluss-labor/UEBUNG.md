# Fertigungsfluss: drei Prüfungen

Anesda Nord · Martin Keller, offengelegte KI-Assistenz

Öffnen Sie das [Lernlabor](https://freezweb.github.io/maschinenmeldungen-lernen/fertigungsfluss-labor/).
Alle Daten sind erfunden. Kopieren Sie das unveränderte JSON vor jeder Übung
erneut aus dem Beispiel und drücken Sie „Ablauf prüfen“. Es erfolgt keine
Übertragung an ERP oder Maschinen.

1. **Doppelmeldung:** Die zweite Quittung R-01 wiederholt die erste. Im Ergebnis
   steht dafür `duplicate`. Ändern Sie nur ihre Stufe auf `validated`.
   Nun steht `conflict`, weil dieselbe Kennung anderen Inhalt trägt.
2. **Reihenfolge:** R-02 meldet `applied` vor `validated`. Das Ergebnis
   `out_of_sequence` zeigt die Lücke. R-03 und R-04 führen den simulierten
   Kandidaten anschließend bis `applied`.
3. **Zielzuordnung:** Für AU-101 fehlt eine Route, deshalb erscheint
   `no_candidate` bei R-05. Ergänzen Sie in `routes` ein Ziel für M-99.
   Bei unveränderter Quittung für ZIEL-01 wird daraus `received`, wenn Sie
   als Ziel für M-99 ebenfalls ZIEL-01 eintragen. Das ist nur eine Simulation.

Für reale Schnittstellen müssen Zielzuordnung, Versionsstand, dauerhafte
Duplikatkontrolle und die Bedeutung jeder Quittungsstufe vereinbart werden.
Keine echten Aufträge, Personendaten oder Zugangsdaten einfügen.

## English

Open the [learning lab](https://freezweb.github.io/maschinenmeldungen-lernen/fertigungsfluss-labor/).
The interface and example identifiers remain German. Reset the example before
each exercise and select “Ablauf prüfen”. All data is fictional and stays local.

1. The repeated R-01 produces `duplicate`. Change only the second R-01 stage
   to `validated` and expect `conflict`.
2. R-02 reports `applied` before validation, producing `out_of_sequence`.
   R-03 and R-04 then advance the simulated candidate to `applied`.
3. AU-101 has no route, so R-05 returns `no_candidate`. Add a route from
   M-99 to ZIEL-01 and expect `received` for R-05.

This exercise does not send orders, book anything or authorize a machine.

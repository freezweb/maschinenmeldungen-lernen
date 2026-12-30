# Vom Auftrag bis zur Liefercharge

Dieses Offline-Beispiel verbindet drei vorhandene Prüfungen. Es zeigt, welche
Auftragsdaten zur Fertigung gehen, welche Mengen und Eingangslose zurückkommen
und welche Fertigchargen einer Lieferung ausdrücklich zugeordnet sind.
Alle Daten sind erfunden. Es werden keine Maschinen, ERP- oder Lagersysteme
verbunden und keine Buchungen ausgeführt.

Direkt im Browser: [Lernbeispiel öffnen](https://freezweb.github.io/maschinenmeldungen-lernen/produktion-bis-lieferung/) oder lokal `index.html` öffnen. Die Eingaben bleiben lokal.

Im entpackten Hauptverzeichnis

```sh
node produktion-bis-lieferung/pruefung.cjs
node --test produktion-bis-lieferung/pruefung.test.cjs
```

Eine eigene erfundene JSON-Datei kann als erstes Argument übergeben werden.
Im Beispiel wird A-17, Revision 2, an M-1 übergeben. Erst ein passender
Empfangseintrag ermöglicht die Prüfung der Rückmeldungen. Die ausdrücklich
angegebenen Massenpläne in Gramm stehen getrennt von der Stückzahl des
Auftrags. Es findet keine automatische Umrechnung statt.

Die identische Wiederholung von E-1 zählt einmal. OUT-1 und OUT-2 werden
aus den akzeptierten Beispielmeldungen an die Lieferprüfung weitergegeben.
Für L-02 sind 2.000 g aus OUT-1 angegeben. Die übrigen 3.000 g bleiben
offen. Ersetzen Sie im Beispiel `null` durch `3000`, um die rein
rechnerische Zuordnung zu prüfen. Löschen Sie den Empfangseintrag, um die
Grenze zu sehen. Lieferungen mit dann unbekannten Fertigchargen werden
abgewiesen.

Ein Ergebnis ohne offene Prüfpunkte bestätigt keine vollständige Fertigung
oder Auslieferung des Auftrags. Es bezieht sich nur auf die angegebenen Daten.

Das Modell verarbeitet neu angebotene Auftragsstände in einem einzelnen
Datensatz. Es prüft keine tatsächliche Maschinenannahme, physische Herkunft
oder Bestandsbuchung. Für einen realen Anschluss müssen unter anderem
Stammdaten, Einheiten, Berechtigungen, Zeitfolge, dauerhafte Quittungen,
Storno und Wiederanlauf fachlich vereinbart werden.

Ergänzend zeigt [Ersatzmaterial und Chargenspur](https://anesdanord.mataroa.blog/blog/ersatzmaterial-freigeben-und-die-tatsachliche-charge-verfolgen/), wie Freigabe und tatsächlicher Verbrauch getrennt bleiben. Das Offline-Beispiel prüft keine Materialfreigabe.

[Individuelle Software und Schnittstellen von Anesda Nord](https://anesda-nord.de/individuelle-software)
· Kommunikation durch Martin Keller, offengelegte KI-Assistenz.
Rechte und Herkunft siehe [NOTICE](../NOTICE.md).

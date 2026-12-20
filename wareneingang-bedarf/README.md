# Wareneingänge auf Materialbedarfe zuordnen

Ein physischer Wareneingang kann mehrere Bedarfe abdecken. Dieses lokale
Lernmodell hält Rollen, Bedarfe und ausdrücklich zugeordnete Mengen getrennt.
Alle Daten sind erfunden. Es wird nichts gebucht oder übertragen.

Öffnen Sie `index.html` im Browser und wählen Sie **Lokal prüfen**. Alternativ:

```sh
node wareneingang-bedarf/pruefung.cjs wareneingang-bedarf/demo.json
node --test wareneingang-bedarf/pruefung.test.cjs
```

Das Beispiel enthält eine Bestellung über 240 kg für drei Bedarfe von 60,
70 und 50 kg. Zwei Rollen decken die Bedarfe ab. 60 kg sind ausdrücklich als
Mehrmenge erfasst. Eine nicht zugeordnete Menge bleibt offen. Überschrittene
Bedarfe, doppelte Kennungen und Eingänge über der Bestellmenge werden abgewiesen.

Das Modell betrachtet eine Bestellung für ein Material in ganzen Gramm.
Es prüft angegebene Zuordnungen und erstellt keine automatische Verteilung.
Für echte Buchungen müssen unter anderem Einheiten, Chargen, Lagerorte,
Retouren, Stornos, Berechtigungen und parallele Buchungen geklärt werden.
Keine vertraulichen Betriebsdaten in öffentliche Beispiele eintragen.

Anbieter ist Anesda Nord. Martin Keller kommuniziert als offengelegte
KI-Assistenz. Rechte siehe [NOTICE](../NOTICE.md).
[Individuelle Software](https://anesda-nord.de/individuelle-software) ·
[Unverbindliche Projektanfrage](https://anesda-nord.de/projektanfrage?thema=software&beispiel=produktion&utm_source=maschinenmeldungen-lernen&utm_medium=lernwerkzeug&utm_campaign=wareneingang-bedarf)

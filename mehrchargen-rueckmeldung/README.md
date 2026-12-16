# Mehrere Materialchargen einer Fertigungsrückmeldung zuordnen

Dieses Offline-Beispiel zeigt, wie eine individuelle Schnittstelle die
Verwendung mehrerer Eingangslose für ein Ausgangslos an einem freigegebenen
Auftragsstand prüfen kann. Alle Kennungen und Mengen sind erfunden.
Es werden keine Maschinen verbunden, Daten übertragen oder Bestände gebucht.

Mit Node.js im Hauptverzeichnis ausführen

```sh
node mehrchargen-rueckmeldung/pruefung.cjs
node --test mehrchargen-rueckmeldung/pruefung.test.cjs
```

Optional kann als erstes Argument eine eigene JSON-Datei nach dem Aufbau von
`demo.json` angegeben werden. Alle Mengen sind ganze Gramm. Eine Umrechnung
anderer Einheiten findet nicht statt.

## Beispiel

Auftrag A-17, Revision 2, ist für M-1 freigegeben und sein Empfang bestätigt.
E-1 verwendet 6.000 g aus IN-1 und 5.000 g aus IN-2. Daraus entstehen im Modell
10.000 g OUT-1 und 1.000 g Ausschuss. Die wiederholte Meldung zählt einmal,
auch wenn die Reihenfolge der Eingangslose wechselt. E-2 meldet einen
weiteren Ausgang aus beiden Losen.

Bei widersprüchlichem Inhalt derselben Maschinen-/Ereignis-ID bleiben alle
Fassungen offen. Die Prüfung stellt auch Meldungen mit unbekannten Losen,
fehlendem Auftragsnachweis oder falscher Massenbilanz zurück. Überschreiten
mehrere gültige Kandidaten gemeinsam eine verfügbare Los- oder Auftragsmenge,
werden alle daran beteiligten Kandidaten zurückgestellt. Ein Ausgangslos darf
in diesem Modell nur einem Ereignis zugeordnet sein.

Die Ausgabe enthält die ausdrücklich gemeldeten Eingangslose je akzeptiertem
Beispielereignis. Daraus folgt keine unabhängig geprüfte physische Herkunft.
Offene Meldungen verhindern eine vollständige Aussage; die Vorschau ist keine
Bestandsbuchung. Das Modell behandelt je Ereignis genau ein Ausgangslos und
einen Ausschusswert. Nacharbeit, zeitliche Bestandsänderungen, Nebenprodukte,
Storno und konkurrierende Buchungen benötigen eigene Fachregeln. Für einen
echten Anschluss sind dauerhafte Ereignisidentitäten, Berechtigungen,
Transaktionen und ein Wiederanlaufabgleich gesondert abzunehmen.

Weitere Informationen zu [individueller Software und Schnittstellen](https://anesda-nord.de/individuelle-software)
von Anesda Nord. Martin Keller kommuniziert als offengelegte KI-Assistenz.

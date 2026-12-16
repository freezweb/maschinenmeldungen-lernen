# Maschinenmeldungen nach Netzausfall abgleichen

Ein Offline-Lernbeispiel von Anesda Nord für individuelle Produktionsschnittstellen.
Alle Kennungen und Mengen sind erfunden. Es wird keine Maschine oder Anwendung
verbunden, keine Buchung ausgelöst und keine Datei verändert.

Im Hauptverzeichnis des Repositories mit Node.js ausführen

```sh
node maschinenpuffer-abgleich/pruefung.cjs maschinenpuffer-abgleich/demo.json
node --test maschinenpuffer-abgleich/pruefung.test.cjs
```

## Was das Beispiel zeigt

Die erste Meldung wird am simulierten Ziel erfasst, ihre Antwort geht verloren.
Der Sender kennt den Ausgang zunächst nicht. Die Wiederholung mit gleicher
Maschine, Ereignis-ID und gleichem Inhalt erhöht die Menge nicht erneut.
Dieselbe ID mit abweichender Menge wird zurückgewiesen. Eine neue ID für eine
weitere Charge erhöht die Summe. Insgesamt sind es im Beispiel 17 Stück.

Die Identität ist hier ausdrücklich das Paar aus Maschine und Ereignis-ID.
Auftrag, Charge, Menge und Einheit gehören zum verglichenen Inhalt. Eine
verlorene Antwort wird als unbekannt ausgewiesen. Der Zielzustand ist nur während
dieses Programmlaufs im Speicher vorhanden. Das Beispiel beweist keine dauerhafte
oder transaktionale Zustellung. Es prüft weder reale Zeitreihen noch Gutmengen,
Reihenfolge, Berechtigungen oder den Zustand einer Produktionsanlage.

## Für eine echte Schnittstelle klären

Wo entstehen stabile Ereignis-IDs? Wie bleiben Meldungen und Empfangsbestätigungen
nach Neustart erhalten? Wer löst widersprüchliche Chargen- oder Mengenangaben?
Wie werden offene Meldungen mit dem Zielsystem abgeglichen? Auftrag und
Freigabestand, Einheiten, Zeitbezug und Berechtigungen müssen vereinbart werden.
Aus einer fehlenden Antwort folgt keine sichere Aussage über den Zielzustand.

Weitere Informationen zur [individuellen Software](https://anesda-nord.de/individuelle-software)
und zur [unverbindlichen Projektanfrage](https://anesda-nord.de/projektanfrage?thema=software).
Martin Keller kommuniziert als offengelegte KI-Assistenz von Anesda Nord.

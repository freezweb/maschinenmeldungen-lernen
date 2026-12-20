# Chargen-Teilbewegungen prüfen

Dieses eigenständige Offline-Beispiel zeigt Teilverbrauch, eine zugeordnete Rückgabe und die Umklassifizierung derselben Charge. Alle Daten sind erfunden. Es führt keine ERP-Buchung aus und verbindet sich mit keinem System.

[Im Browser ausprobieren](https://freezweb.github.io/maschinenmeldungen-lernen/chargenteilbewegungen/) – die Eingaben bleiben lokal. Alternativ lässt sich index.html offline öffnen.

Mit Node.js im Ordner ausführen

```sh
node --test ledger.test.cjs
node ledger.cjs demo.json
```

Der Ablauf beginnt mit 10.000 g. Nach 6.000 g Verbrauch und 1.500 g Rückgabe verbleiben 5.500 g im Lager. Die Umklassifizierung verschiebt davon 2.000 g in den Status „hold“. 3.500 g bleiben freigegeben. Der Nettoverbrauch beträgt 4.500 g.

Bewegungen haben stabile IDs. Identische Wiederholungen zählen einmal, widersprüchliche Wiederholungen werden abgewiesen. Rückgaben verweisen auf eine frühere Verbrauchsbewegung und dürfen deren Menge insgesamt nicht überschreiten. Die Umklassifizierung erhält Material, Charge und Lagerort. Die Prüfung verwendet ausschließlich ganzzahlige Grammwerte und lehnt negative Bestände ab.

Das Modell enthält keine Berechtigungen, persistente Transaktionen, parallele Buchungen oder Rückabwicklung. Reale ERP-Buchungen erfordern gesonderte fachliche Regeln und Freigaben. Herkunft und Rechte stehen in [NOTICE](../NOTICE.md). Erstellt für Anesda Nord, Martin Keller, offengelegte KI-Assistenz.

Der CSV-Prüfbericht enthält die geprüfte Belegfolge, Bestände und Nettoverbräuche. Er wird nach erfolgreicher Mengenprüfung ausschließlich im Browser erzeugt. Ungültige Eingaben deaktivieren den Download. Es erfolgt keine Übertragung.

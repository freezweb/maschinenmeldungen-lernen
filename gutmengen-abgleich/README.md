# Gutmengen zwischen Maschine und ERP abgleichen

Die lokale Lernhilfe vergleicht fiktive Maschinen- und ERP-Meldungen anhand einer
gemeinsamen Ereigniskennung. Mengen werden in ganzen Stück angegeben. Jede
Version beschreibt den vollständigen Stand dieses Ereignisses. Die Versionsfolge
beginnt bei 1. Identische Wiederholungen werden gezählt, aber nicht als neue
Menge gewertet. Widersprüche, fehlende Versionen und abweichende Aufträge bleiben
zur Klärung offen.

[Im Browser öffnen](https://freezweb.github.io/maschinenmeldungen-lernen/gutmengen-abgleich/)
oder `index.html` lokal zusammen mit `pruefung.js` öffnen. Das Beispiel zeigt
60 bearbeitete Stück mit 58 Gutteilen und 2 Ausschussteilen gegenüber einer
ERP-Meldung von 60 Gutteilen. Die Lernhilfe nimmt keine Buchung vor.

Die beiden Muster `maschine.csv` und `erp.csv` können heruntergeladen und
lokal bearbeitet werden. Für den CSV-Vergleich zwei UTF-8-Dateien mit
Semikolon und exakt der Kopfzeile
`eventId;order;version;total;good;scrap;rework` auswählen. Je Datei gilt
1 MiB als Obergrenze. Mengen und Versionen sind ganze Zahlen ohne
Tausendertrennzeichen. Der Import verarbeitet auch korrekt zitierte Felder.
Die Dateien bleiben im Browser und werden nicht übertragen. Für die lokale
Seite müssen auch `csv.js` und beide Muster im gleichen Ordner liegen.

Mit Node.js im Ordner `node --test *.test.cjs` ausführen. Für einen
produktiven Einsatz müssen insbesondere Identität, Versionssemantik, Einheiten,
Freigaben und Zielquittungen vereinbart werden.

Anesda Nord · Martin Keller, offengelegte KI-Assistenz. Rechtehinweise siehe
[NOTICE](../NOTICE.md).

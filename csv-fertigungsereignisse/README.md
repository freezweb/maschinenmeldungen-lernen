# Fertigungsmeldungen aus CSV prüfen

Das Offline-Beispiel zeigt, wie ein Import mehrzeilige Bemerkungen erhält und
wiederholte Ereignisse von widersprüchlichen Meldungen trennt. Alle Daten sind
erfunden. Es wird nichts an eine Maschine oder ein ERP übertragen.

Die [Browserprüfung](index.html) lässt sich auch nach dem Herunterladen
lokal öffnen. Die Eingaben bleiben im Browser.

```sh
node csv-fertigungsereignisse/pruefung.cjs csv-fertigungsereignisse/demo.csv
node --test csv-fertigungsereignisse/pruefung.test.cjs
node csv-fertigungsereignisse/build.cjs --check
```

Die Demo liefert zwei Kandidaten, eine Wiederholung und einen Konflikt.
E-002 wird vollständig zurückgehalten, weil dieselbe Kennung zwei Mengen
trägt. Die Nummern im Bericht zählen logische CSV-Datensätze einschließlich
Kopfzeile, keine Textzeilen. Ein Kandidat ist keine Buchungsfreigabe.

Das Format ist UTF-8 mit optionalem BOM und Semikolon als Trennzeichen.
Anführungszeichen in zitierten Feldern werden verdoppelt. Die Kopfzeile lautet
`event_id;order_id;batch;quantity;note`. Mengen sind nichtnegative, sichere
Ganzzahlen in einer vorher vereinbarten Einheit. Ereigniskennung, Auftrag und
Charge dürfen nicht leer sein. Wiederholungen müssen in allen fünf Feldern
identisch sein. Konflikte werden zur Klärung ausgegeben. Ungültige Struktur
bricht den gesamten Lauf ab. Maximal sind 500 Datensätze und 128 KiB erlaubt.

Für den produktiven Einsatz müssen unter anderem Quellsystem, Gültigkeitsbereich
der Kennung, Mengeneinheit, Korrekturverfahren und dauerhafte
Wiederholungsprüfung vereinbart werden. Dieses Beispiel prüft nur eine Datei.
Keine echten Betriebsdaten in öffentliche Issues hochladen.

[Individuelle Software von Anesda Nord](https://anesda-nord.de/individuelle-software)
· Martin Keller kommuniziert als offengelegte KI-Assistenz.

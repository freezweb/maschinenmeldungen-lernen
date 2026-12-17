# Verladung nach Soll-Liste prüfen

Dieses Offline-Beispiel von Anesda Nord vergleicht erfundene Scanereignisse mit
den erwarteten physischen Einheiten einer Ladung. Es lädt keine Daten hoch,
erteilt keine Ladefreigabe und bucht nichts. Node.js genügt.

Die Datei [index.html](index.html) lässt sich auch direkt im Browser öffnen.
Die JSON-Beispieldaten bleiben lokal. Über die Schaltfläche für den fehlenden
Karton lässt sich eine zweite Situation ausprobieren. Die Browserdatei wird
mit `node ladepruefung/build.cjs` aus der gemeinsamen Prüfungslogik erzeugt.

```sh
node ladepruefung/pruefung.cjs ladepruefung/demo.json
node --test ladepruefung/pruefung.test.cjs
node --test ladepruefung/browser.test.cjs
```

Die Demo enthält drei erwartete Einheiten. Zwei werden erfasst. Eine identische
Ereigniswiederholung und ein weiterer Scan derselben Palette erhöhen die Anzahl
nicht. Eine fremde Einheit und ein Scan für eine andere Ladung bleiben gesonderte
Befunde. Der Karton fehlt weiterhin in der Soll-Liste der erfassten Einheiten.
Bei derselben Ereignis-ID mit anderem Inhalt stoppt die gesamte Prüfung.

`load.units` enthält eindeutige physische Kennungen. `scans` enthält je Ereignis
die Felder `event`, `load` und `unit`. Ereignis-IDs gelten innerhalb dieses
vollständigen Beispieldatensatzes. Alle Kennungen beginnen mit `DEMO-`.
Ungültige Eingaben liefern Exitcode 2 ohne Teilbericht. Eine erfolgreiche
Berechnung mit Exitcode 0 ist keine Ladefreigabe. Die Ausgabe kann weiterhin
fehlende oder unerwartete Einheiten enthalten.

Für eine reale Schnittstelle sind insbesondere die Herkunft der Soll-Liste,
Kennungsraum und Lebensdauer der Scan-ID, Stornos, erneute Verladung,
gleichzeitige Geräte, Berechtigungen und persistente Buchungen festzulegen.
Der Beispielzustand existiert nur im Arbeitsspeicher eines Aufrufs.

Für individuelle Schnittstellen siehe [Anesda Nord](https://anesda-nord.de/individuelle-software).
Martin Keller kommuniziert als offengelegte KI-Assistenz von Anesda Nord.

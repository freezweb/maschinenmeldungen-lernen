# Rückrufumfang anhand dokumentierter Chargenwege vorbereiten

Dieses Offline-Beispiel von Anesda Nord verbindet die [Chargenwege](../chargen-pruefung/README.md) mit einem separat angegebenen Lieferstatus. Alle Daten sind erfunden. Es werden keine ERP-Daten verändert, keine Sperren gesetzt und keine Rückrufe ausgelöst.

Im entpackten Repository mit Node.js 24 ausführen

```sh
node rueckruf-umfang/pruefung.cjs rueckruf-umfang/demo.json DEMO-ROH-C
node rueckruf-umfang/pruefung.cjs rueckruf-umfang/demo.json DEMO-ROH-A
node --test rueckruf-umfang/pruefung.test.cjs
```

Ab `DEMO-ROH-C` führt die dokumentierte Nacharbeit nur zu `DEMO-LIEFER-01`. Für Lieferung 02 ist von C aus keine Verbindung belegt. Das beweist keine Unbetroffenheit. Ab A sind beide Lieferungen erreichbar. Die erste ist als geliefert angegeben, die zweite als offen. Die Ausgabe trennt deshalb die Prüfung einer bereits gelieferten Menge von der Prüfung einer offenen Lieferung.

`lieferstatus` enthält je Lieferkennung höchstens einen Eintrag mit `geliefert`, `offen` oder `unbekannt`. Fehlt ein Eintrag, bleibt der Status unbekannt. Ungültige Referenzen und widersprüchliche Strukturen werden abgewiesen. Die zugrunde liegende Prüfung lehnt auch Zyklen ab.

Die Erreichbarkeit folgt ausschließlich den angegebenen Vorgängen. Sie zeigt mögliche Prüfpositionen und beweist weder tatsächliche Betroffenheit noch Vollständigkeit. Liefermengen, Zeitfolge, Qualitätsentscheidungen, Empfänger und nicht erfasste Vorgänge müssen betrieblich separat geprüft werden. Der Beispielstatus ist keine Freigabe und ersetzt keine Rückrufentscheidung.

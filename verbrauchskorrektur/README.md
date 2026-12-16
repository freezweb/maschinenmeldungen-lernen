# Verbrauchskorrekturen bei Fremdfertigung

Eine nachträgliche Verbrauchskorrektur darf die ursprüngliche Meldung nicht unsichtbar machen. Diese Offline-Lernhilfe ergänzt die [Fremdfertigungsprüfung](../fremdfertigung-verbrauch/README.md) um explizit verknüpfte Korrekturen und Stornos. Alle Daten sind erfunden.

Mit Node.js im Ordner ausführen

```sh
node pruefung.cjs demo.json
node --test pruefung.test.cjs
```

Die Ausgabe enthält die ursprüngliche und die wirksame Bilanz sowie die Korrekturkette. `replaces` verweist auf eine ursprüngliche Verbrauchs-ID oder die vorherige Korrektur. `qty` ist die neue absolute Grammmenge, keine Differenz. `null` storniert die Meldung. Eine explizite Null bleibt dagegen ein gültiger Messwert. Gleiche Wiederholungen werden einmal gezählt. Widersprüche, Verzweigungen, unbekannte Ziele und Zyklen stoppen die Prüfung.

Im Beispiel wird der Verbrauch von A-101 von 29.700 g über 29.900 g auf 29.800 g korrigiert. Die Meldung zu A-102 wird storniert. Der rechnerische Rest beträgt danach 60.200 g. Die ursprünglichen Ereignisse bleiben für die Prüfung erhalten.

Für den produktiven Einsatz sind unter anderem Berechtigungen, Zeitbezug, Freigaben, Einheiten, persistente Historie und ERP-Buchungsregeln gesondert zu klären. Das Beispiel führt keine Buchung aus und verbindet sich mit keiner Maschine.

Erstellt von Anesda Nord. Martin Keller ist die offengelegte KI-Kommunikationsassistenz. Für individuelle Schnittstellen siehe [Anesda Nord](https://anesda-nord.de/individuelle-software).

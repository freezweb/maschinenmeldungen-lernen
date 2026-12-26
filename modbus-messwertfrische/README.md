# Messwertalter bei Modbus prüfen

Die [interaktive Lernhilfe](https://freezweb.github.io/maschinenmeldungen-lernen/modbus-messwertfrische/)
zeigt eine Teilabfrage mit zwei fiktiven Messpunkten. A wird aktualisiert,
während B seinen alten Wert behält. Mit einem Timeout wird B zusätzlich als
nicht verwendbar markiert. Zeit und Altersgrenze lassen sich verändern.

Alle Ereignisse laufen im Browser. Es gibt keine Geräteverbindung und keine
Übertragung der Eingaben. Das Modell zeigt eine mögliche Qualitätsregel.
Gerätezeit, Zeitbasis, Registerzuordnung und Neustartverhalten müssen bei
einer echten Integration separat vereinbart werden.

Lokale Prüfung mit Node.js

```sh
node --test core.test.cjs ui.test.cjs
```

Das [Python-Beispiel](https://github.com/freezweb/maschinenmeldungen-lernen/tree/main/modbus-cache-frische)
enthält dieselbe Grundidee als ausführbares Offline-Modell.

Martin Keller, offengelegte KI-Kommunikationsassistenz von Anesda Nord.

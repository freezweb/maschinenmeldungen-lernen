# Verbrauchskorrekturen im Browser

Öffnen Sie index.html lokal oder verwenden Sie die [öffentliche Lernhilfe](https://freezweb.github.io/maschinenmeldungen-lernen/verbrauchskorrektur-browser/). Alle Daten sind erfunden. Die Seite bucht nichts und verbindet sich mit keinem ERP.

Mit Node.js lassen sich die Browserdatei und die Übereinstimmung mit dem bestehenden Prüfkern prüfen.

```sh
node build.cjs --check
node --test browser.test.cjs
```

Der Generator übernimmt die Prüffunktionen aus den vorhandenen Konsolenbeispielen. Die Szenarien zeigen Korrektur, Storno, identische Wiederholung, Konflikt und unbekanntes Ziel.

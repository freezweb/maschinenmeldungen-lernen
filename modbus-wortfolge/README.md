# Modbus-Wortfolge prüfen

Die [Offline-Seite](https://freezweb.github.io/maschinenmeldungen-lernen/modbus-wortfolge/) vergleicht vier Float32-Bytefolgen mit einem oder zwei unabhängigen Referenzwerten. Die Werte sind erfunden. Im Beispiel passen zunächst ABCD und CDAB zur gewählten Toleranz. Die zweite Probe trennt diese Kandidaten.

Die Toleranz ist absolut und gilt je Probe. Die Seite prüft keine Registeradressen, Skalierungen oder Gerätespezifikationen und liest keine Geräte aus. Auch ein einzelner Treffer ist keine Freigabe für eine Produktionsanbindung.

Lokal mit Node.js aus diesem Ordner ausführen

```sh
node build.mjs
node build.mjs --check
node --test *.test.mjs
```

Danach index.html im Browser öffnen. Es werden keine Eingaben übertragen.

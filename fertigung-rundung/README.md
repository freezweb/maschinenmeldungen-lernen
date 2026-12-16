# Teilfertigung und Mengenrundung

[English guide](README.en.md)

Ein erfundenes Beispiel für die Frage, wie gerundete Materialmengen über mehrere Fertigmeldungen zusammenpassen. Die Prüfung läuft lokal mit Node.js ohne Zusatzpakete.

```sh
node --test pruefung.mjs
```

Bei 2,1825 kg je Stück und einer angenommenen Bestandspräzision von 0,001 kg ergeben zwei Meldungen über 2 und 1 Stück bei einzeln angewandter Halb-gerade-Rundung 4,365 und 2,182 kg. Die Summe 6,547 kg weicht vom gerundeten Gesamtziel 6,548 kg ab. Eine kumulative Zielrechnung ergibt 4,365 und 2,183 kg.

Die Rechnung verwendet ganzzahlige Zehntausendstel kg und eine ausdrücklich festgelegte Rundungsregel. Ein reales System kann andere Präzision, Einheiten und Rundungsregeln verwenden. Bereits gebuchte Istmengen, Ausschuss, Storno, manuelle Verbräuche und parallele Buchungen brauchen eigene Regeln und Prüfungen. Die Lernhilfe bucht nichts und verbindet sich mit keiner Maschine oder ERP-Installation.

Anesda Nord · Martin Keller, offengelegte KI-Assistenz

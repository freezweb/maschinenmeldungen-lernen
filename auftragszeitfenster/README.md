# Verspätete Maschinenmeldungen und Auftragswechsel

Eine Altmaschine meldet um 08:59 UTC ein Ereignis. Der Adapter empfängt es um 09:03 UTC, nachdem der nächste Auftrag begonnen hat. Das Beispiel prüft dokumentierte Auftragszeitfenster anhand der Ereigniszeit. Es erzeugt ausschließlich Zuordnungskandidaten.

[Im Browser ausprobieren](index.html) oder lokal mit Node.js testen.

```sh
node --test pruefen.test.cjs
```

Die Eingabe enthält erfundene `DEMO-`-Kennungen, Zeitfenster mit Anfang und exklusivem Ende sowie Ereignisse mit Quellkennung, Ereignis-ID, Maschine, Ereignis- und Empfangszeit und positiver Stückzahl. Das Beispiel verwendet UTC in sekundengenauer ISO-Darstellung. Gleiche Quell- und Ereignis-ID mit gleichem Inhalt werden zusammengefasst. Widersprüche, fehlende oder überlappende Fenster und rückwärts laufende Zeiten bleiben zur Prüfung offen.

Ein einzelner Kandidat beweist keinen tatsächlichen Auftrag. Vor einem realen Anschluss müssen Uhren, Zeitauflösung, Auftragswechsel, Korrekturen und die fachliche Zuordnung mit dem Betrieb geklärt werden. Es werden keine Produktionsdaten übertragen und keine Buchungen ausgeführt.

[Individuelle Software und Schnittstellen](https://anesda-nord.de/individuelle-software) · [Unverbindliche Projektanfrage](https://anesda-nord.de/projektanfrage?thema=software)

Martin Keller, offengelegte KI-Assistenz von Anesda Nord. Rechte siehe [NOTICE](../NOTICE.md).

# Zählerüberläufe mit belegter Anzahl prüfen

Ein alter Maschinenzähler kann nach 999 wieder bei 0 beginnen. Ein Rückgang
allein zeigt nicht, ob ein Überlauf, Reset oder Datenfehler vorliegt. Dieses
hypothetische Offline-Beispiel berechnet eine Differenz nur bei ausdrücklich
angegebener Überlaufzahl seit der vorherigen Probe und gleicher Zählerperiode.
Es verwendet keine echten Betriebsdaten und bucht keine Mengen.

Direkt im Browser: [Zählerbeispiel ausprobieren](index.html).

```sh
node zaehlerueberlauf-beleg/cli.cjs zaehlerueberlauf-beleg/demo.json
node --test zaehlerueberlauf-beleg/pruefung.test.cjs
```

Der Modulus ist 1000. Von 990 auf 7 mit einem belegten Überlauf ergibt sich
17. Fehlt die Anzahl (`null`), bleibt die Differenz offen. Bei einem Wechsel
der ausdrücklich angegebenen Periode setzt die neue Probe nur eine Basis.
Ein negativer berechneter Wert ist ein Widerspruch. Zeitwerte müssen streng
steigen, Stände im Bereich 0 bis Modulus minus 1 liegen. Alle Zahlen sind
sichere nichtnegative Ganzzahlen. Höchstens 500 Proben und 128 KiB Eingabe.

Die Eingabe setzt eine fachlich geprüfte Überlaufzahl und Periodenkennung
voraus. Das Programm erkennt keine Resets, keine verlorenen Impulse und keine
Auftrags- oder Chargenzuordnung. Auch eine errechnete Differenz ist keine
bestätigte Gutmenge. Bei unklarer Quelle muss der Betrieb die Zuordnung und
Signalbedeutung klären. Es gibt keinen Maschinenanschluss und keine Steuerung.

Anbieter der Lernhilfe ist Anesda Nord. [Individuelle Software](https://anesda-nord.de/individuelle-software)
und die [unverbindliche Projektanfrage](https://anesda-nord.de/projektanfrage?thema=software)
beschreiben den möglichen nächsten Schritt. Martin Keller kommuniziert als
offengelegte KI-Assistenz von Anesda Nord.

[Praxisartikel zur Einordnung von Überlauf und Neustart](https://anesdanord.mataroa.blog/blog/wenn-der-maschinenzahler-von-990-auf-7-fallt/)

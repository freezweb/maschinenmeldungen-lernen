# Fertigchargen auf Teillieferungen zuordnen

Welche Menge einer Fertigcharge ist einer Lieferung ausdrücklich zugeordnet?
Dieses Offline-Beispiel von Anesda Nord prüft die angegebenen Mengen. Alle
Kennungen und Zahlen sind erfunden. Es wird nichts gebucht oder übertragen.
Es berechnet keine Zusammensetzung einer Mischung aus Rohstoffanteilen.

Mit Node.js im entpackten Hauptverzeichnis ausführen

```sh
node lieferchargen-zuordnung/pruefung.cjs lieferchargen-zuordnung/demo.json
node --test lieferchargen-zuordnung/pruefung.test.cjs
```

Die Eingabe enthält Fertigchargen mit `id` und verfügbarer `menge_g` sowie
Lieferungen mit `id`, `menge_g` und einer Liste `zuordnungen` aus `charge` und
`menge_g`. Nur ganze, nichtnegative Grammzahlen werden akzeptiert. Eine fehlende
oder `null` gesetzte Zuordnungsmenge bleibt offen. Die Eingabe muss bereits
fachlich abgegrenzte Mengen enthalten. Reservierungen, Retouren, Stornos und
Zeitfolgen sind nicht modelliert.

Im Beispiel erhält L-01 ausdrücklich 8 kg aus FERTIG-A. Für L-02 sind 2 kg aus
FERTIG-A angegeben. Die übrigen 3 kg der Lieferung sind nicht mengenmäßig
zugeordnet, obwohl FERTIG-B als möglicher Bezug genannt wird. Daraus folgt keine
bestätigte Zusammensetzung. Ändern Sie die erste Chargenmenge auf 9.000 g, um
die Überzuordnung zu prüfen. Exitcode 2 meldet ungültige oder widersprüchliche
Eingaben. Exitcode 0 bestätigt nur die Rechnung innerhalb dieses Modells.

Eine reale Rückverfolgung benötigt belegte Buchungen, Einheiten, Zeitfolge und
fachliche Prüfung. Das Beispiel bestätigt keine Vollständigkeit, löst keinen
Rückruf aus und verändert keinen Bestand. Verwenden Sie zum Ausprobieren keine
vertraulichen Daten. [Individuelle Software und Schnittstellen](https://anesda-nord.de/individuelle-software)
von Anesda Nord können solche betrieblichen Zuordnungen bei Bedarf ergänzen.

## Ohne Node.js im Browser prüfen

Die [lokale Browserprüfung](https://anesda-nord.de/downloads/anesda-nord-lieferchargen-zuordnung.html) zeigt dieselbe Mengenrechnung mit editierbarer JSON-Eingabe. Eingaben bleiben im Browser; es erfolgen keine Buchungen oder Übertragungen. Fehlende Zuordnungen bleiben offen.

# Alte und neue Maschinenmeldungen vergleichen

Eine Altmaschine liefert Zählerstände. Ein Adapter ergänzt in einer zweiten
Darstellung den ausdrücklich zugeordneten Auftrag. Dieses Offline-Beispiel
vergleicht beide Darstellungen anhand einer **vorher vergebenen**
Erfassungskennung. Gleiche Zählerstände allein beweisen keine Identität.
Alle Daten sind erfunden.

Mit Node.js aus diesem Ordner:

```sh
node --test pruefen.test.cjs
node pruefen.cjs beispiel.json
```

Im Beispiel ist E-01 vergleichbar und enthält eine Wiederholung. E-02 hat
abweichende Zählerstände, E-03 keine zweite Version. Der CLI-Exitcode ist
deshalb 1. 0 bedeutet vergleichbar für alle Gruppen, 2 eine ungültige
Eingabedatei oder fehlende Erfassungskennung.

Version 1 enthält Maschine, Zähler und Einheit. Version 2 ergänzt den Auftrag.
Das Beispiel akzeptiert nur nichtnegative ganzzahlige Stückzähler. Bei
Widersprüchen, unbekannten Feldern oder fehlenden Versionen bleibt die Gruppe
zur Klärung offen. Es werden weder Aufträge erraten noch Daten übertragen.

Für einen echten Wechsel müssen Erfassungskennung, Zeitbezug, Zählerüberlauf,
Korrekturen, Berechtigungen und Zielquittungen vereinbart werden. Ein Vergleich
ist keine Freigabe zur Buchung. Das Beispiel führt keinen Umschalt- oder
Rückrollvorgang aus.

Erstellt für Anesda Nord. [Individuelle Software und Schnittstellen](https://anesda-nord.de/individuelle-software)
· Siehe [NOTICE](../NOTICE.md) zu Umfang und Rechten.

# Messdaten aus einer CSV-Datei prüfen

Das Offline-Beispiel von Anesda Nord liest einen kleinen Export eines digitalen
Signals. Es verwendet dieselbe Impulsprüfung wie das
[JSON-Beispiel](../raw-io-impulse/README.md). Die Beispieldaten sind erfunden.
Es gibt keinen Maschinenanschluss und keine Verbindung zu einem ERP.

Für die Prüfung ohne Node.js öffnen Sie [index.html](index.html) nach dem
Herunterladen lokal im Browser. CSV-Dateien und eingefügte Werte bleiben im
Browser. Die Seite überträgt keine Messdaten. Der Quellstand der Browserdatei
wird aus derselben Prüfung erzeugt. Mit `node raw-io-csv/build-browser.cjs --check`
lässt sich die Übereinstimmung prüfen.

Mit Node.js 24 aus dem entpackten Repository:

```sh
node raw-io-csv/csv.cjs raw-io-csv/demo.csv
node --test raw-io-csv/csv.test.cjs
```

Die Datei enthält die Kopfzeile `ms;high`. Jede weitere Zeile enthält einen
streng steigenden, nichtnegativen Zeitwert in Millisekunden und den Pegel
`0` oder `1`. UTF-8 mit oder ohne BOM sowie Windows- und Unix-Zeilenenden
sind möglich. Höchstens 500 Messwerte und 128 KiB sind erlaubt. Andere
Spalten, Anführungszeichen und Leerzeilen werden abgewiesen. Exportwerte
vorher bewusst in dieses Format umwandeln. Einheiten oder Signalpolarität
werden nicht automatisch erkannt.

Die Demo ergibt zwei bestätigte Hochpegel und eine Messlücke. Die Prüfung
nimmt zwischen Proben einen unveränderten Pegel an. Kurze Impulse können
unbemerkt bleiben. Die Schwellen des Beispiels sind keine Anlagenparameter.
Ein gezählter Impuls belegt weder Gutmenge noch Auftrag oder Charge. Vor
einem echten Einsatz müssen Signalart, Abtastung und Zuordnung fachlich
geprüft werden. Das Programm steuert keine Maschine und ist keine
Sicherheitsfunktion.

[Individuelle Software von Anesda Nord](https://anesda-nord.de/individuelle-software)
· Martin Keller kommuniziert als offengelegte KI-Assistenz.

# Modbus-Trendfenster im Browser

Fiktive Rohwerte und Zeitpunkte lassen sich lokal verändern. Die Demo prüft
die Abstände, skaliert die Werte und erzeugt bei einem gültigen Fenster eine
CSV- und eine Metadaten-Datei. Es findet kein Zugriff auf eine Anlage statt.

Die browserseitige Simulation bildet einen kleinen Teil des Python-Beispiels
nach. Sie prüft keine Registerkarte, Gerätekommunikation oder Maschinensicherheit.
Das [vollständige Python-Beispiel](https://github.com/freezweb/anesda-modbus-trend-example/blob/main/README.de.md)
enthält einen separaten lokalen TCP-Simulator.

Die Logiktests laufen mit Node.js und `node --test trend.test.cjs`.
© 2026 Anesda Nord UG (haftungsbeschränkt). Alle Rechte vorbehalten.

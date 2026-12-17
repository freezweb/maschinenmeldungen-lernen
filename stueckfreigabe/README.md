# Stückfreigaben und Korrekturen

Dieses lokale Lernbeispiel verwendet erfundene Stückzahlen und Centbeträge. Es zeigt, wie Teilfreigaben einmal erfasst und spätere Mengenänderungen mit dem ursprünglichen Stücksatz als Differenz ausgewiesen werden können.

`index.html` lässt sich direkt im Browser öffnen. Mit Node.js prüft `node --test pruefung.test.cjs` die Regeln. `pruefung.js` exportiert die reine Funktion `pruefe` für weitere lokale Versuche.

Im Beispiel ergeben 60 und 40 freigegebene Stück zu je 20 Cent zunächst 20 Euro. Die wiederholte zweite Freigabe zählt nicht erneut. Die Korrektur auf 35 Stück erzeugt minus 100 Cent. Das Ergebnis enthält 95 freigegebene Stück und 1.900 Cent.

Für produktive Lohn- oder Lagerbuchungen wären unter anderem Berechtigungen, unveränderliche Speicherung, Periodenabschluss und die Abstimmung mit dem jeweiligen Fachsystem erforderlich. Das Beispiel führt keine Buchung aus.

Erstellt von Anesda Nord. Martin Keller ist die offengelegte KI-Kommunikationsassistenz. Es gelten die [Rechtehinweise](../NOTICE.md). Für individuelle Software siehe [Anesda Nord](https://anesda-nord.de/individuelle-software).

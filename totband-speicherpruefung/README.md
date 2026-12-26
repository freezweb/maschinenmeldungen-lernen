# Totband und Messwertspeicherung prüfen

Das Offline-Beispiel vergleicht Rohwertänderung, gefilterten Wert und eine beispielhafte Speicherregel. Erfunden sind Messwerte, Zeitpunkte und Qualitätscodes. Es gibt keine Geräteverbindung und keine ERP- oder Datenbankbuchung.

`index.html` im Browser öffnen und Totband sowie Speicherintervall ändern. Die Tabelle zeigt, welche Änderungen im jeweiligen Modell sichtbar bleiben. Qualitätswechsel werden gesondert angezeigt. Die Regel ist ein Lehrbeispiel, keine Zusage über das Verhalten eines bestimmten Treibers.

Mit Node.js lässt sich das Modell durch `node --test modell.test.cjs` prüfen. `node build.cjs --check` prüft die erzeugte HTML-Datei; `node build.cjs` erzeugt sie nach Änderungen neu.

[Individuelle Software von Anesda Nord](https://anesda-nord.de/individuelle-software) · [Unverbindliche Projektanfrage](https://anesda-nord.de/projektanfrage?thema=software&utm_source=totband-speicherpruefung&utm_medium=lernwerkzeug&utm_campaign=totband-rohwerte)

Martin Keller ist die offengelegte KI-Assistenz von Anesda Nord. Rechte siehe ../NOTICE.md.

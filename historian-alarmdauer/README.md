# Totband und Alarmdauer im Historian prüfen

Die beiden eigenständigen HTML-Dateien lassen sich lokal öffnen. Das Modell vergleicht
erfundene Rohwerte mit einer vereinfachten Speicherung und einer Alarmverzögerung.
Parameter und Szenarien sind veränderbar. Es gibt keine Geräteverbindung und keine
Maschinen- oder ERP-Buchung. Reale Historian-Systeme können andere Regeln verwenden.

- [Deutsch](index.html)
- [English](index.en.html)
- [Online-Lernfenster](https://anesda-nord.de/downloads/anesda-nord-historian-totband.html)
- [English online](https://anesda-nord.de/downloads/anesda-nord-historian-deadband-en.html)

Die HTML-Dateien können einzeln heruntergeladen und offline geöffnet werden. Nur die
freiwillig gewählten weiterführenden Links benötigen Internetzugang. Das Beispiel
ersetzt keine Anlagen- oder Sicherheitsprüfung.

Mit Node.js prüfen `node --test *.test.cjs` und `node build.cjs --check` das Modell
und die beiden Seiten. Nach Änderungen erzeugt `node build.cjs` beide HTML-Dateien.
Lerncode und fiktive Daten sind eigenständig erstellt. Rechtehinweise stehen in
der [NOTICE](../NOTICE.md).

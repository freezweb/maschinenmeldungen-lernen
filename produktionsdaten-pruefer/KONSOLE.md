# Produktionsdaten in der Konsole prüfen

Dieses Lernbeispiel prüft drei CSV-Dateien lokal mit Node.js. Die Regeln stammen aus dem Produktionsdaten-Prüfer von Anesda Nord. Es werden keine Daten übertragen, gespeichert oder gebucht. Verwenden Sie für die Lernübung ausschließlich erfundene Daten.

Im Hauptverzeichnis des Repositorys:

```sh
node produktionsdaten-pruefer/cli.cjs produktionsdaten-pruefer/anesda-nord-beispiel-auftraege.csv produktionsdaten-pruefer/anesda-nord-beispiel-verwendungen.csv produktionsdaten-pruefer/anesda-nord-beispiel-lieferungen.csv --charge MAT-01
```

Mit `--auftrag AU-1001` lassen sich die Beziehungen eines Auftrags ansehen. Ohne Auswahl enthält die Ausgabe nur Fehler und Liefermengen je Auftrag. Die JSON-Ausgabe kann Kennungen enthalten. Beim Weitergeben vorher prüfen.

Exitcode 0 bedeutet, dass die geprüften Regeln keinen Fehler gefunden haben. Code 1 bedeutet, dass der vollständige Bericht Fehler enthält. Code 2 steht für Aufruf- oder Lesefehler. Pro Datei sind höchstens 2 MiB UTF-8 mit Semikolon als Trennzeichen zulässig.

Eine Lieferung ist über das Fertigungslos zugeordnet. Die genaue Materialmenge einer einzelnen Lieferung lässt sich daraus nicht ableiten. Die Prüfung ersetzt weder Qualitätsfreigabe noch Bestandsprüfung. Es gibt keine Verbindung zu Maschinen oder ERP-Systemen.

Der Browser-Prüfer liegt in `index.html`. Die Konsole benötigt keine Paketinstallation und keine Netzwerkverbindung.

Lieferungen dürfen mehrere Fertigungslose enthalten. Je Kombination aus Lieferung, Auftrag und Fertigungslos wird eine Zeile erwartet. Mehrere Positionen derselben Kombination vorher in derselben Einheit zusammenfassen.

# Dasselbe CSV-Beispiel lokal in der Konsole prüfen

Diese Ergänzung startet die vorhandene Prüfung aus `assets/csv-check.js` ohne Browser. Sie enthält keine zweite Prüfregel-Implementierung. Die Browseroberfläche bleibt unverändert. Der Konsolenstarter ist im vollständigen ZIP-Paket v1.2.0 enthalten; ältere ZIP-Versionen werden nicht geändert.

Benötigt wird eine vorhandene Node.js-Installation. Es gibt keine Paketinstallation, Netzverbindung, Datenbank oder automatische Dateiänderung. Bitte ausschließlich erfundene Beispieldaten verwenden. Die Konsole benötigt den aktuellen Repository-Quellstand oder das vollständige Release-Paket v1.2.0.

Im Hauptverzeichnis des heruntergeladenen Quellpakets:

```sh
node tools/pruefe-csv.cjs data/meldungen.csv
```

Die JSON-Ausgabe enthält dieselben sechs Entscheidungen wie die Browser-Lernhilfe: zwei übernehmbare Meldungen, eine identische Wiederholung und drei zurückzustellende Meldungen. „Übernehmbar“ bezieht sich ausschließlich auf die [Beispielregeln](REGELN.md). Das Programm überträgt oder bucht nichts in einem Zielsystem.

## Exitcodes unterscheiden

| Code | Bedeutung |
| --- | --- |
| `0` | Prüfung abgeschlossen, keine Meldung nach den Beispielregeln zurückgestellt. Auch identische Wiederholungen können enthalten sein. Keine technische oder fachliche Freigabe für einen echten Datenweg. |
| `1` | Prüfung abgeschlossen, mindestens eine Meldung muss nach den Beispielregeln geklärt werden. Der Bericht ist vollständig. Das unveränderte Ausgangsbeispiel liefert diesen Code. |
| `2` | Aufruf, Dateilesen, UTF-8 oder CSV-Struktur fehlerhaft; kein Teilbericht auf der Standardausgabe. |

Bei Code `1` nicht einfach mit der nächsten Importstufe fortfahren. Im Beispiel müssen die zurückgestellten Meldungen zunächst geklärt werden. Ob und wie ein realer Arbeitsablauf fortgesetzt werden darf, ist gesondert zu vereinbaren.

Der unveränderte Parser begrenzt Eingaben auf 40.000 Zeichen und 100 Meldungen. Die Konsole begrenzt das Einlesen zusätzlich auf 160.000 Bytes und erwartet eine reguläre UTF-8-Datei. Sie unterstützt dieselben Semikolon-, Anführungszeichen-, Zeit- und Wiederholungsregeln wie die Browserfassung.

## Textbericht ausdrücklich anfordern

```sh
node tools/pruefe-csv.cjs --text data/meldungen.csv
```

Dieser Bericht enthält auch die gesamte geprüfte CSV-Eingabe. Eine bewusst gewählte Umleitung wie `> pruefbericht.txt` speichert die Ausgabe nach den Regeln Ihrer Shell und kann vorhandene Dateien überschreiben. Das Programm selbst legt keine Berichtsdatei an. Bitte keine echten Kunden- oder Zugangsdaten prüfen oder in öffentliche Issues kopieren.

## Tests

```sh
node --test tests/learning.test.cjs tests/cli.test.cjs auftrags-versand-pruefung/pruefung.test.cjs revisions-pruefung/pruefung.test.cjs
```

Die neuen Konsolentests starten den tatsächlichen Prozess und prüfen Exitcodes, vollständige Ergebnisse, unveränderte Eingabedateien, strukturelle Fehler, ungültiges UTF-8 und die Eingabegrenze.

Anbieter: Anesda Nord UG (haftungsbeschränkt). Vorbereitung und Kommunikation: Martin Keller, offengelegte KI-Assistenz, keine natürliche Person. Verantwortlicher Geschäftsführer: Daniel Eschenlohr. Rechte und Grenzen: [NOTICE.md](NOTICE.md).

# Schreibstatus prüfen · Write response review

## Deutsch

Öffnen Sie `index.html` lokal im Browser. Die beiden JavaScript-Dateien müssen daneben liegen. Wählen Sie ein Beispiel oder ändern Sie die fiktiven JSON-Daten und prüfen Sie sie lokal. Kennungen bestehen aus Großbuchstaben, Ziffern und Unterstrichen und beginnen mit einem Buchstaben. Zulässige Statuswerte sind `accepted`, `rejected` und `unknown`.

Das [Offline-Paket mit SHA-256-Prüfsumme](https://github.com/freezweb/maschinenmeldungen-lernen/releases/tag/schreibstatus-pruefhilfe-v1.0.0) enthält alle Dateien.

Die Prüfung ordnet Einzelantworten den angefragten Punkten zu. Fehlende, doppelte und unerwartete Antworten verhindern eine vollständige positive Einordnung. Auch eine positive Meldung bestätigt keinen physischen Anlagenzustand. Vor einer Wiederholung sind Zustand, Zuständigkeit und freigegebene Verfahren zu klären. Es gibt keinen automatischen Wiederholungsversuch.

Alle Daten sind erfunden. Es gibt keine Netzwerk-, Maschinen- oder ERP-Anbindung und keine Schreiboperation. Keine echten Produktionsdaten eingeben. Die Links auf der Seite öffnen externe Ziele nur bei Auswahl.

Optionale Tests mit Node.js: `node --test review.test.cjs`.

[Fachbeitrag](https://anesdanord.mataroa.blog/blog/wenn-ein-schreibauftrag-nur-teilweise-gelingt/) · [Individuelle Software](https://anesda-nord.de/individuelle-software)

## English

Open `index.html` locally and select English. Edit the fictional requested points and reported replies, then review locally. Identifiers start with an uppercase letter and contain only uppercase letters, digits and underscores. Status values are `accepted`, `rejected` and `unknown`.

The [offline package and SHA-256 checksum](https://github.com/freezweb/maschinenmeldungen-lernen/releases/tag/schreibstatus-pruefhilfe-v1.0.0) include all files.

Missing, duplicate or unexpected replies prevent a complete positive assessment. A positive report does not verify physical machine state. Check actual state, responsibility and approved procedures before any retry. The tool never retries, connects to equipment or writes to an ERP. Do not enter real production data.

Run optional tests with `node --test review.test.cjs`.

Martin Keller · disclosed AI assistant of Anesda Nord. © 2026 Anesda Nord UG (haftungsbeschränkt). All rights reserved. This publication grants no new software or trademark licence.

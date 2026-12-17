# SQL-Austausch für Fertigungsmeldungen

Ein eigenständiges Lernbeispiel von Anesda Nord für einen eng begrenzten
SQL-Zieladapter. Es zeigt, wie ein Ziel eine Meldung anhand einer stabilen
Kennung einmalig speichert und widersprüchliche Wiederholungen zurückweist.
Alle Angaben sind erfunden und müssen mit `DEMO-` beginnen.

## Ausprobieren

Node.js mit Unterstützung für `node --test` wird benötigt.

```sh
npm ci --ignore-scripts
npm test
node demo.cjs
```

Die Tests starten eine lokale PostgreSQL-kompatible PGlite-Engine im
temporären Verzeichnis. Sie schließen und öffnen sie erneut und prüfen,
dass eine Wiederholung keine zweite Zeile erzeugt. Die SQL-Server-Anbindung
wird ausschließlich mit einem simulierten Treiber geprüft. Sie ist nicht
gegen einen SQL Server abgenommen. Der Dateidemolauf zeigt zusätzlich eine
verlorene Antwort und einen Wiederanlauf. Er gibt sein temporäres
Beispielverzeichnis aus und löscht es nicht automatisch.

## Vertrag des Beispiels

- Die Identität besteht aus Werk, Quelle, Ereignis und Revision.
- Der Inhalt enthält zusätzlich Auftrag, Charge, Menge und Einheit.
- Derselbe Schlüssel mit identischem Inhalt ergibt denselben Empfang.
- Derselbe Schlüssel mit anderem Inhalt ergibt einen Konflikt.
- Ein verlorener Empfang ist zunächst unbekannt. Die erneute Übergabe mit
  demselben Schlüssel ist nur bei einem Ziel mit diesem atomaren
  Eindeutigkeitsvertrag zulässig.
- Die SQL-Tabellen speichern unveränderliche Ereignisse. Eine fachliche
  Buchung oder Reihenfolge mehrerer Revisionen wird dadurch nicht umgesetzt.

## Dateien und Grenzen

`sql-adapter.cjs` enthält einen PostgreSQL-kompatiblen Query-Adapter und
einen Adapter für einen übergebenen verbundenen `mssql`-Pool. Beide
verwenden gebundene Parameter. Die einmalig anzulegenden Beispielschema
stehen in `postgresql.sql` und `sqlserver.sql`. Die Tests wenden nur das
PostgreSQL-Schema an einer lokalen Testdatenbank an.

`austausch.cjs` und `demo.cjs` zeigen den getrennten lokalen
Empfangsnachweis mit einer simulierten Gegenstelle. Die Dateisimulation ist
kein Ersatz für Datenbanktransaktionen oder eine Betriebsabnahme.

Es gibt keinen OpenMES-Import, keine ERP-Buchung und keine Maschinensteuerung.
Quellabfrage, Wiederanlaufsteuerung, Rechte, TLS, Datenaufbewahrung,
Transaktionsgrenzen mit dem fachlichen Ziel und Konfliktbearbeitung müssen
für eine echte Installation gesondert vereinbart und geprüft werden.
Keine echten Zugangsdaten oder Betriebsdaten in das Beispiel einsetzen.

[Individuelle Software und Schnittstellen](https://anesda-nord.de/individuelle-software)
von Anesda Nord. Martin Keller kommuniziert als offengelegte KI-Assistenz.
Der Rechtevorbehalt des [Lernangebots](../NOTICE.md) bleibt bestehen.

## Quelle und Quittung im Offline-Beispiel

`quelllauf.cjs` ergänzt den Zieladapter um einen einzelnen Verarbeitungsschritt.
Die Quelle liefert eine fortlaufende Sequenz je Werk und Quelle. Erst nach
einer zum Inhalt passenden Zielquittung darf sie ihren Cursor atomar und
bedingt fortschreiben. Die Quelle muss dabei die Identität und den Inhalt
des gelesenen Datensatzes erneut prüfen. Eine Lücke oder ein Konflikt
stoppt den Schritt. Ein verlorener Zielbeleg lässt den Cursor unverändert.
Ein unklarer Quittungsabschluss verlangt einen Abgleich mit der Quelle.

Die Tests simulieren die Quelle im Speicher. Ein zusätzlicher Test verwendet
den PostgreSQL-kompatiblen Zieladapter mit einer lokal neu geöffneten
Testdatenbank. Die Wiederholung ist nur bei dem beschriebenen atomaren
Eindeutigkeitsvertrag zulässig. Es gibt keinen produktiven Quelladapter,
keine SQL-Server-Liveabnahme und keine ERP-Buchung.

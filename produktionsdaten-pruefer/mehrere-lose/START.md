# Eine Lieferung mit mehreren Fertigungslosen

Alle Kennungen und Mengen sind erfunden. Die erste Lieferung enthält
drei Positionen aus zwei Aufträgen. Das Fertigungslos FL-2 wird auf zwei
Lieferungen verteilt. Die Materialcharge MAT-B ist über FL-2 beiden
Lieferungen zugeordnet. Eine genaue Materialmenge je Lieferung ist daraus
noch nicht belegt.

Im Hauptverzeichnis des Repositorys ausführen:

```sh
node produktionsdaten-pruefer/cli.cjs produktionsdaten-pruefer/mehrere-lose/auftraege.csv produktionsdaten-pruefer/mehrere-lose/verwendungen.csv produktionsdaten-pruefer/mehrere-lose/lieferungen.csv --charge MAT-B
```

Erwartet werden beide Lieferungen für MAT-B. Die Mengenbilanz zeigt für
AU-201 insgesamt 100 Stück und für AU-202 20 Stück. Im Browser können
dieselben drei CSV-Dateien einzeln ausgewählt werden.

Zum Gegenprüfen eine Kopie von lieferungen.csv bearbeiten und die erste
Position unverändert doppelt eintragen. Der Prüfer meldet die doppelte
Kombination aus Lieferung, Auftrag und Fertigungslos. Eine Änderung der
Menge von LI-2 auf 16 ergibt eine Überlieferung für AU-201.

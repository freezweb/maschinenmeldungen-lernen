# Vom ERP-Auftrag zur Fertigungsquittung

Die Lernhilfe verbindet eine lokale Übergabeprüfung mit simulierten Quittungen.
Öffnen Sie `index.html` im Browser oder führen Sie mit Node.js aus

```sh
node --test fertigungsfluss-labor/fluss.test.cjs
node fertigungsfluss-labor/cli.cjs fertigungsfluss-labor/beispiel.json
```

Die Beispieldaten sind erfunden. Die Eingabe enthält Maschinenziele,
bekannte Auftragsstände, neue freigegebene Aufträge und Quittungen. Nur
eindeutig zugeordnete, zur Übergabe bereite Kandidaten können im Modell
quittiert werden. `received`, `validated` und `applied` müssen in dieser
Reihenfolge vorliegen. Gleiche Quittungskennungen mit anderem Inhalt und
falsche Ziele werden angezeigt. Eine Wiederholung verändert den Stand nicht.

Die Auswertung hält ihren Stand nur im Arbeitsspeicher. Sie überträgt keine
Aufträge, prüft keine echten Berechtigungen und steuert keine Maschine.
Für einen realen Betrieb müssen dauerhafte Idempotenz, Wiederanlauf,
Freigaben, Zuständigkeiten und die Bedeutung der Zielquittungen vereinbart
werden. Ein simulierter Anwendungsstatus ist kein realer Empfangsnachweis.

Anbieter ist Anesda Nord. Martin Keller kommuniziert als offengelegte
KI-Assistenz. Rechte siehe [NOTICE.md](../NOTICE.md).

[Offline-Paket 1.0.0](https://github.com/freezweb/maschinenmeldungen-lernen/releases/tag/fertigungsfluss-labor-v1.0.0) enthält die Lernhilfe samt Prüfcode, Beispieldaten und Prüfsummen.

[Übung mit erwarteten Ergebnissen / guided exercise](UEBUNG.md)

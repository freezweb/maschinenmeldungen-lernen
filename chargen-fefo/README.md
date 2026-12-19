# Chargen nach Verwendbarkeit planen

Das kostenlose [Browserbeispiel](https://freezweb.github.io/maschinenmeldungen-lernen/chargen-fefo/) zeigt mit erfundenen Daten eine vereinfachte FEFO-Planung. Freigegebene Chargen werden nach dem frühesten noch gültigen Verwendbarkeitsdatum ausgewählt. Bei Gleichstand entscheidet zuerst der Wareneingang, dann die Kennung.

Der Beispielauftrag benötigt 7.000 g. Charge B liefert rechnerisch 3.000 g frei verfügbare Menge, Charge A weitere 4.000 g. C ist abgelaufen, D gesperrt. Bereits reservierte Mengen sind ausgeschlossen. Das Verwendbarkeitsdatum gilt einschließlich des Plantags.

`index.html` lässt sich auch lokal öffnen. Alternativ im Repository ausführen

```sh
node chargen-fefo/cli.cjs
node --test chargen-fefo/plan.test.cjs
```

`cli.cjs` akzeptiert optional den Pfad zu einer anderen **erfundenen** JSON-Datei nach dem Muster `demo.json`. Mengen sind ganzzahlige Grammwerte. Unbekannte oder gesperrte Chargen werden nicht zugeteilt; eine Unterdeckung bleibt sichtbar. Ungültige Eingaben brechen die Prüfung ab.

Die Planung ändert keine Bestände und reserviert nichts. Lagerort, Qualitätsprüfung, tatsächliche Verwendbarkeit, parallele Reservierungen und betriebliche Freigaberegeln müssen separat geprüft werden. Keine echten Betriebsdaten eingeben. Rechte und Herkunft stehen in [NOTICE](../NOTICE.md). Erstellt für Anesda Nord, Martin Keller, offengelegte KI-Assistenz.

# Chargennachtrag lokal prüfen

Die Konsole nutzt denselben Prüfkern wie die Browser-Lernhilfe. Node.js genügt, es gibt keine Netzverbindung und keine ERP-Buchung. Bitte ausschließlich erfundene Daten verwenden.

```sh
node chargennachtrag/pruefe.cjs chargennachtrag/beispiel.json
```

Die JSON-Ausgabe enthält Restbestände, Einzelentscheidungen und Zähler. Das Beispiel enthält eine identische Wiederholung, eine widersprüchliche Kennung, einen abgeschlossenen Auftrag und einen zu hohen Verbrauch. Die anfänglichen Beispielbestände sind LOT-A 10.000 g und LOT-B 6.000 g. Die Ereignisse werden in Dateireihenfolge geprüft.

| Exitcode | Bedeutung |
| --- | --- |
| 0 | Alle Ereignisse zugeordnet oder identische Wiederholungen. |
| 1 | Mindestens ein Ereignis muss geklärt werden. Der vollständige Bericht wurde ausgegeben. |
| 2 | Aufruf oder Datei ungültig. Kein Teilbericht. |

Der Starter erwartet ein JSON-Array mit höchstens 100 Ereignissen und 160.000 UTF-8-Bytes. Felder sind id, order, lot, grams und status. Siehe [Beispieldaten](beispiel.json) und [Prüfkern](modell.cjs). Die Auswertung erteilt keine Freigabe für echte Fertigungsdaten.

Tests aus dem Repository-Hauptverzeichnis:

```sh
node --test chargennachtrag/modell.test.cjs chargennachtrag/cli.test.cjs
```

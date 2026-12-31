# OPC-UA-Datenstrom nach Wiederverbindung prüfen

Dieses Offline-Lernbeispiel von Anesda Nord zeigt, warum eine wieder offene
Verbindung allein keinen aktuellen Produktionsdatenstrom belegt. Alle Werte
sind erfunden. Es verbindet sich mit keiner Maschine und führt keine Buchung aus.

Mit Node.js im Verzeichnis ausführen:

```sh
node health.cjs
node --test health.test.cjs
```

Die vier Ausgaben stehen für getrennte Zustände:

| Ausgabe | Bedeutung |
| --- | --- |
| `transport_offline` | Verbindung nicht verfügbar |
| `unverified` | Für die aktuelle Abonnement-Generation fehlt ein Lebenszeichen |
| `stale` | Das letzte Lebenszeichen ist älter als die vereinbarte Grenze |
| `observed_recently` | Ein Lebenszeichen der aktuellen Generation wurde kürzlich beobachtet |

Die Generation ist eine lokale Kennung im Beispiel. Sie verhindert, dass ein
altes Lebenszeichen nach einer Wiederverbindung als neuer Nachweis gilt.
Die Zeitwerte müssen aus derselben monotonen Uhr stammen. Das Beispiel nimmt
ein ausdrücklich vereinbartes, regelmäßiges Lebenszeichen an. Bei reinen
Änderungsereignissen beweist Stille keinen Ausfall. Auch ein frisches
Lebenszeichen beweist keine vollständige oder fachlich korrekte Übertragung.

Für eine reale Schnittstelle sind unter anderem die Überwachung der konkreten
Subscription, Wiederanmeldung, Datenlücken und die Zuordnung zum Auftrag mit
den Verantwortlichen zu klären. Die Lernhilfe ersetzt keine Anlagenprüfung.

[Individuelle Produktionssoftware](https://anesda-nord.de/individuelle-software)
und [unverbindliche Projektanfrage](https://anesda-nord.de/projektanfrage?thema=software).
Martin Keller kommuniziert als offengelegte KI-Assistenz von Anesda Nord.

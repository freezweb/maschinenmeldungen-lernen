# Zählerstände beim Auftragswechsel zuordnen

Diese kostenlose Offline-Lernhilfe von **Anesda Nord** zeigt, wie ein fortlaufender Maschinenszähler auf zwei aufeinanderfolgende Fertigungsaufträge bezogen werden kann. Alle Kennungen, Zeiten und Mengen sind erfunden. Es werden keine Maschinen verbunden und keine Buchungen ausgelöst.

## Ausprobieren

`index.html` lokal öffnen oder die [Browseransicht](https://freezweb.github.io/maschinenmeldungen-lernen/zaehler-auftragswechsel/) verwenden. Vier feste Fälle zeigen die normale Zuordnung, einen fehlenden Grenzstand, einen widersprüchlichen Grenzstand und einen fallenden Zähler.

Mit vorhandenem Node.js lassen sich dieselben Regeln prüfen:

```sh
node -e "const p=require('./zaehler-auftragswechsel/pruefung.js'); console.log(p.check(p.example('normal')))"
node --test zaehler-auftragswechsel/pruefung.test.cjs
```

Die Befehle gelten aus dem Hauptverzeichnis des Repositories. `check` akzeptiert Auftragsintervalle mit `id`, `from`, `to` und Zählerstände mit `at`, `count`. Zeitpunkte sind UTC im Format `2026-12-20T09:00:00.000Z`; Zählerstände sind nichtnegative ganze Zahlen.

## Was die Ergebnisse bedeuten

Von 100 auf 112 Stück bis zum Wechsel gehören im Beispiel 12 Stück zu DEMO-A. Von 112 auf 120 gehören 8 Stück zu DEMO-B. Ohne den Zählerstand am Wechsel lassen sich die 20 Stück nicht belastbar aufteilen. Widersprüchliche Werte am selben Zeitpunkt und ein fallender Zähler bleiben Klärfälle. Identische Wiederholungen zählen einmal. Überlappende Auftragsintervalle sind unzulässig.

Die Hilfe setzt einen gemeinsamen Zähler und ausdrücklich bekannte Wechselzeitpunkte voraus. Nicht erkannt werden etwa ungemeldete Wechsel, verdeckte Resets, Zählerüberläufe, Ausschuss oder Nacharbeit. Vor einer realen Buchung müssen Zähleridentität, Einheit, Zeitbasis, Wechselbestätigung und Korrekturregeln vereinbart werden.

Für eine individuelle Anbindung siehe [Software für die Produktion](https://anesda-nord.de/individuelle-software). Kommunikation über Martin Keller, offengelegte KI-Assistenz von Anesda Nord. Rechte siehe [NOTICE](../NOTICE.md).

## Eigene Eingabe

Die Browseransicht enthält ein lokales JSON-Feld. Über „Beispiel einsetzen“ lässt sich das Format übernehmen. Aufträge benötigen eindeutige Kennungen und die UTC-Felder `from` und `to`; Zählerstände benötigen `at` und `count`. Die Daten werden weder übertragen noch gespeichert. Die Prüfung akzeptiert höchstens 1.000 Aufträge, 5.000 Zählerstände und 200.000 Zeichen.

Zum Unterschied zwischen Stückzählern und Energiezählern: [Energie pro Fertigungsauftrag](https://anesdanord.mataroa.blog/blog/energie-pro-fertigungsauftrag-zahlerstande-richtig-zuordnen/).

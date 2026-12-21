# Teilrückläufe bei Fremdvergabe

Fiktives Offline-Lernbeispiel von Anesda Nord. Zwei Aufträge gehen an denselben
Dienstleister. Das Beispiel trennt Versand, Gutmenge, Ausschuss und Storno.

## Verwendung

`index.html` lokal im Browser öffnen und einen Verlauf auswählen. Die Datei
benötigt keine Netzverbindung. Für die Konsole genügt Node.js.

```sh
node --test pruefung.test.cjs
node build.cjs --check
```

`node build.cjs` erzeugt die Browserdatei aus derselben Prüflogik und denselben
Beispieldaten. Die Prüfung erwartet ganzzahlige Stückzahlen. Ereignis-IDs werden
bei identischem Inhalt einmal gezählt. Widersprüche und unzulässige Mengen
stoppen die Auswertung. Ein Storno hebt genau einen vorherigen Rücklauf auf.

Die rechnerische Freigabe ist eine Lernannahme. Ausschuss, Ersatzlieferungen,
Qualitätsentscheidungen und reale Lager- oder Finanzbuchungen benötigen eigene
Regeln. Es gibt keine ERP-Anbindung und keine Verarbeitung echter Betriebsdaten.

[Individuelle Software von Anesda Nord](https://anesda-nord.de/individuelle-software).
Martin Keller kommuniziert als offengelegte KI-Assistenz. Rechte siehe
[NOTICE](../NOTICE.md).

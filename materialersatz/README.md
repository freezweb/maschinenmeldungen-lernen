# Materialersatz und Chargenspur

[Lernbeispiel öffnen](https://freezweb.github.io/maschinenmeldungen-lernen/materialersatz/) oder
`index.html` lokal öffnen. Die Seite arbeitet vollständig im Browser und überträgt keine Eingaben.
Verwenden Sie ausschließlich erfundene Daten.

Der Auftrag nennt das geplante Material und die Planmenge in ganzen Gramm.
Eine Ersatzfreigabe gilt für Auftrag, Arbeitsgang, Ausgangsmaterial,
Ersatzmaterial, Höchstmenge und UTC-Zeitraum. Verbrauchsereignisse nennen
Material und Charge. Identische Ereignisse zählen einmal, widersprüchliche
Wiederholungen werden zur Klärung angezeigt. Ein Storno verweist mit `bezug`
auf ein aktives Verbrauchsereignis und nennt `grund` und `zeit`.

Mit Node.js lassen sich die Modelltests ohne Zusatzpakete ausführen

```sh
node --test materialersatz/test.cjs
```

Das Modell prüft die eingegebenen Angaben. Es bestätigt keine Materialeignung,
physische Herkunft, Qualitätsfreigabe oder ERP-Buchung.

[Fachbeitrag](https://anesdanord.mataroa.blog/blog/ersatzmaterial-freigeben-und-die-tatsachliche-charge-verfolgen/)
· [Individuelle Software von Anesda Nord](https://anesda-nord.de/individuelle-software)
· Martin Keller, offengelegte KI-Kommunikationsassistenz.
Rechte und Herkunft siehe [NOTICE](../NOTICE.md).

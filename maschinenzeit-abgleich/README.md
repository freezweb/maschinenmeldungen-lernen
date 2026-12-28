# Maschinenzeiten vergleichen

Die lokale Lernhilfe vergleicht erfundene Ereignisse anhand begrenzter Unsicherheit der Maschinenzeit. Alle Werte beziehen sich auf denselben frei gewählten Zeitursprung. Der Offset ist Maschinenzeit minus Referenzzeit. Das Referenzintervall ist `[localMs - offsetMaxMs, localMs - offsetMinMs]`.

Nur strikt getrennte Intervalle ergeben eine Reihenfolge. Bei Berührung, Überlappung oder unbekanntem Offset bleibt sie offen. Die Eingabe muss die Offsetgrenzen bereits fachlich begründen; die Anwendung ermittelt oder verifiziert sie nicht. Zeitliche Reihenfolge beweist keine Kausalität.

`index.html` zusammen mit `pruefung.js` lokal öffnen. Keine Daten werden übertragen. Höchstens 50 Ereignisse, eindeutige DEMO-Kennungen und sichere ganzzahlige Millisekunden. Für die automatisierten Logiktests genügt `node --test maschinenzeit-abgleich/pruefung.test.cjs` aus dem Repository-Wurzelverzeichnis.

Anbieter ist Anesda Nord. [Individuelle Software](https://anesda-nord.de/individuelle-software) · [Unverbindliche Projektanfrage](https://anesda-nord.de/projektanfrage?thema=software).

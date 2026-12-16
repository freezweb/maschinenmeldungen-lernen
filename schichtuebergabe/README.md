# Offene Punkte bei der Schichtübergabe

Dieses kostenlose Offline-Beispiel von Anesda Nord trennt den Empfang einer
Meldung von ihrer fachlichen Klärung. Alle Kennungen und Schichten sind erfunden.
Es werden keine Maschinen gesteuert und keine Daten übertragen.

## Beispiel

Die Spätschicht meldet einen offenen Prüffall als `DEMO-A`, Revision 1.
Die Nachtschicht bestätigt den Empfang dieser Revision. Der Punkt bleibt offen.
Wird danach Revision 2 erfasst, gilt der alte Empfang nicht für den neuen Stand.
Eine Klärung muss als eigene Meldung mit neuer Revision dokumentiert werden.

```sh
node --test schichtuebergabe/pruefung.test.mjs
```

Mit vorhandenem Node.js lässt sich `pruefeUebergabe` aus `pruefung.mjs` in
einem lokalen Test importieren. Die Funktion erwartet zwei Listen mit
Meldungen (`id`, `revision`, `status`, `schicht`) und Empfangsbestätigungen
(`id`, `revision`, `schicht`). Die neueste Revision je Kennung wird ausgewertet.
Das Beispiel betrachtet ausschließlich den Empfang durch `NACHT`. Doppelte
Meldungsrevisionen und Empfänge unbekannter Revisionen werden abgewiesen.

Ein Empfang bestätigt keine Behebung, Anlagenfreigabe oder sichere Fortsetzung.
Das Modell prüft weder Zuständigkeiten noch Zeitfolge, Berechtigungen oder
Vollständigkeit. Für einen realen Betrieb müssen Schichtkalender, Eskalation,
Verantwortliche und die tatsächliche fachliche Freigabe gesondert geregelt werden.
Bitte keine echten Betriebsdaten in öffentliche Issues stellen.

Für individuelle Verbindungen zwischen Fertigung und vorhandenen Systemen:
[Anesda Nord – individuelle Software](https://anesda-nord.de/individuelle-software).
Es gelten die [Herkunfts- und Rechtehinweise](../NOTICE.md).

# Variantenstücklisten vor der Freigabe prüfen

Eine gemeinsame Vorlage kann je nach Farbe oder Größe andere Teile und Mengen benötigen. Dieses Offline-Beispiel zeigt eine mögliche Vorschau mit erfundenen Daten. Es erstellt keine ERP-Stückliste und gibt keine Fertigung frei.

[Interaktive Vorschau im Browser](https://freezweb.github.io/maschinenmeldungen-lernen/variantenstueckliste/).

Mit vorhandenem Node.js im Ordner ausführen:

```sh
node demo.mjs
node --test varianten.test.mjs
```

Die Demo vergleicht eine kleine blaue und eine große rote Rahmenvariante. Für die rote Variante zeigt sie die geänderte Profillänge und die zusätzliche Verstärkung.

Ohne Node.js lässt sich `index.html` lokal im Browser öffnen. Farbe und Größe sind auswählbar. Der Vergleichsstand kann übernommen werden, ohne Daten zu speichern oder zu übertragen. Die Seite wird mit `node build-page.mjs` aus derselben Prüflogik erzeugt. `node build-page.mjs --check` prüft die Übereinstimmung.

`preview` nimmt eine Vorlage, Varianten mit Attributen und optional die vorherigen Zeilen je Varianten-ID entgegen. Zeilen können an Attribute gebunden sein. Eine passende Regel ersetzt Material oder Menge. Mehrere passende Regeln oder fehlende Attribute führen zur Klärung. Mengen sind positive Dezimalzeichenfolgen mit höchstens drei Nachkommastellen; der Vergleich verwendet einheitliche Darstellung. Die Ausgabe enthält neue Zeilen und hinzugefügte, geänderte oder entfernte Positionen.

Für den betrieblichen Einsatz müssen Einheiten, Variantenstammdaten, Versionsführung, Freigaben und das Verhalten bestehender Fertigungsaufträge gesondert festgelegt werden. Die Vorschau verändert die Eingaben nicht und verbindet sich mit keinem ERP.

Lernhilfe von Anesda Nord. Alle Kennungen und Daten sind erfunden.

# Chargenereignisse im Browser

Das Offline-Beispiel vergleicht eine Zeitzuordnung mit expliziten Eingangsreferenzen.
Wählen Sie überlappende Vorgänge, entfernen Sie einen Eingang oder wiederholen
Sie ein Ereignis. Ein Widerspruch bei derselben Kennung stoppt die Prüfung.

[Browserseite öffnen](https://freezweb.github.io/maschinenmeldungen-lernen/chargenereignisse-experiment/)

Alle Daten sind erfunden. Die Seite überträgt keine Eingaben und führt keine
Buchungen aus. Der Sollzustand stammt aus dem Beispielgenerator. Ergebnisse
belegen keine Wirkung an realen Maschinen.

## Eigene Beispieldaten

Die Seite prüft zusätzlich lokal eine eingefügte, anonymisierte CSV mit den
Spalten `art;kennung;maschine;zeit;eingangskennungen`. Erlaubte Arten sind
`Eingang` und `Ausgang`. Zeitwerte müssen Zahlen in derselben Einheit sein.
Mehrere Eingangskennungen werden mit `|` getrennt. Beispiel:

```text
art;kennung;maschine;zeit;eingangskennungen
Eingang;E1;M1;10;
Eingang;E2;M1;11;
Ausgang;A1;M1;12;E1|E2
```

Identische Wiederholungen zählen einmal. Widersprüchliche Kennungen stoppen
die Prüfung. Fehlende Eingänge, abweichende Maschinen und zeitlich spätere
Eingänge werden getrennt angezeigt. Die Prüfung bestätigt keine tatsächlichen
Materialbewegungen. Eingaben bleiben im Arbeitsspeicher der Seite und werden
beim Löschen oder Verlassen verworfen. Keine vertraulichen Daten einfügen.

Mit Node.js lassen sich die Browserdatei und Tests prüfen.

    node build.cjs --check
    node --test core.test.cjs browser.test.cjs

Der ergänzende [Python-Versuch](experiment.py) vergleicht größere synthetische
Datensätze. Die [Quellen und Modellgrenzen](README.md) gelten für dieses Beispiel.
[Individuelle Software](https://anesda-nord.de/individuelle-software) von Anesda Nord.
Martin Keller, offengelegte KI-Assistenz. Rechte siehe [NOTICE](../NOTICE.md).

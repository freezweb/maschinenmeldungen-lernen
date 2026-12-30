# Prüfbericht und Chargenzuordnung

Lokales Lernbeispiel für einen Prüfplatz mit getrenntem ERP. Alle Daten sind erfunden.
Die Seite index.html lässt sich ohne Installation öffnen. Node.js kann die Logik mit
`node --test pruefuebergabe.test.cjs` prüfen.

## Datenvertrag

Beide Quellen liefern Listen mit `report`, `order`, `lot`, `operation`,
`drawing`, `revision` und `verdict`. Die Berichtskennung bezeichnet in beiden
Quellen denselben Bericht. Revisionen beginnen bei 1 und bilden vollständige
Stände. `verdict` ist einer der Werte `pass`, `fail` oder `hold`.
Wiederholte identische Revisionen werden gezählt und nicht mehrfach verarbeitet.
Lücken, widersprüchliche Revisionen und wechselnde Auftrags-, Chargen- oder
Arbeitsgangzuordnungen bleiben zur Klärung offen.

## Grenzen

Die Prüfung vergleicht gemeldete Daten. Sie bewertet keine Messwerte, Toleranzen,
Messmittel oder Produktqualität und erteilt keine Freigabe. Es werden keine
Maschinen oder ERP-Systeme angesprochen. Für einen realen Anschluss müssen
Kennungen, Revisionen, Verantwortlichkeiten und Fehlerbehandlung vereinbart werden.

## Lokaler CSV-Abgleich

UTF-8, Semikolon, maximal 1 MiB und 10.000 Zeilen je Quelle. Kopfzeile und Werte stehen im Beispiel der Seite. Die Datei verbleibt im Browser. Der Abgleich erteilt keine Qualitätsfreigabe.

## Nacharbeit und Ausschuss unterscheiden

Die [Mengenübung zu Nacharbeit und Ausschuss](https://freezweb.github.io/maschinenmeldungen-lernen/nacharbeit-und-ausschuss/) zeigt mit erfundenen Daten, wie gesperrte Mengen, Nacharbeit und dokumentierte Entscheidungen getrennt bleiben. Ein Prüfbericht allein ist keine Qualitätsfreigabe. Die Übung bucht nichts im ERP.

## Prüfverweise in ERPNext

Die [ERPNext-Lernhilfe zur Qualitätsprüfung](../erpnext-quality-trace/README.md) zeigt mit fiktiven Daten, wie Belegart, Belegnummer, Artikel und Charge gemeinsam geprüft werden. Ein Prüfverweis erteilt keine Qualitätsfreigabe.

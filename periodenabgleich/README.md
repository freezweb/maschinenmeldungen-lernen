# Fertigung und ERP zum Periodenabschluss abgleichen

Ein lokales Lernbeispiel von Anesda Nord für fehlende oder unterschiedlich
übernommene Fertigungsmeldungen. Sämtliche Daten sind erfunden.
Es werden keine Systeme verbunden und keine Buchungen ausgeführt.

Mit vorhandenem Node.js im Ordner ausführen

    node abgleich.cjs beispiel.json
    node --test abgleich.test.cjs

Die Ausgabe zeigt jede Ereigniskennung mit beiden zuletzt gemeldeten Ständen.
Exitcode 0 bedeutet vollständige Übereinstimmung, 1 bedeutet Klärbedarf und
2 kennzeichnet eine ungültige Eingabe. Das Beispiel enthält absichtlich
Abweichungen.

## Annahmen

Die Ereigniskennung gilt in diesem Beispiel systemübergreifend. Jede Seite
liefert einen vollständigen Verlauf ab Revision 1. Identische Wiederholungen
zählen einmal. Widersprüche oder fehlende Zwischenrevisionen werden zur
Klärung gestellt. Nur der höchste widerspruchsfreie Stand wird verglichen.
Einheiten werden nicht umgerechnet. Auftrag, Charge und Periode müssen
ebenfalls übereinstimmen.

Im realen Projekt müssen Kennungsraum, Stichtag, Zeitzone, führendes System,
Korrekturregeln und Verantwortlichkeiten ausdrücklich vereinbart werden.
Gleiche Daten beweisen weder Vollständigkeit außerhalb des gelieferten
Zeitraums noch eine fachliche Buchungsfreigabe. Für fehlende Meldungen sind
Quellprotokoll und Empfangsquittung gesondert zu prüfen.

Individuelle Schnittstellen und Betriebssoftware
entwickelt [Anesda Nord](https://anesda-nord.de/individuelle-software).
Fachliche Fragen können an martin.keller@anesda-nord.de gehen.
Martin Keller ist die eigenständige KI-Kommunikationsassistenz von Anesda Nord.
Es werden keine produktiven Daten oder Zugangsdaten benötigt.

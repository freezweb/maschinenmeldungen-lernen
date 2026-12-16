# Produktionsdaten zuordnen

Ein lokaler Abgleich für die Vorbereitung einer Schnittstelle zwischen ERP und Fertigung. Das Beispiel zeigt Auftragsdaten in Richtung Fertigung und Istmengen in Richtung ERP. Alle Daten sind erfunden.

Mit Node.js aus diesem Ordner ausführen

```sh
node --test pruefen.test.cjs
node pruefen.cjs beispiel.json
```

Exitcode 0 bedeutet, dass alle angegebenen Zuordnungen dokumentiert sind. Exitcode 1 kennzeichnet offene Punkte, Exitcode 2 eine ungültige Eingabe. Im Beispiel bleibt die Umrechnung von Gramm in Kilogramm offen.

Für ein eigenes Datenblatt je Feld Quelle, Ziel, Richtung, Einheiten und den Stand der fachlichen Bestätigung erfassen. Mehrfach belegte Ziele und abweichende Einheiten werden zur Klärung angezeigt. Die Prüfung führt keine Umrechnung aus und belegt weder Datenqualität noch die tatsächliche Maschinenfreigabe. Berechtigungen, Zeitbezug, Fehlerbehandlung und Quittungen sind separat abzustimmen.

Keine Netzwerkverbindung, keine produktiven Buchungen. Für eine individuelle Anbindung siehe [Anesda Nord](https://anesda-nord.de/individuelle-software).

## Im Browser ausprobieren

[Feldzuordnungen lokal bearbeiten und prüfen](https://freezweb.github.io/maschinenmeldungen-lernen/produktionsdaten-vertrag/) funktioniert ohne Installation. Die Beispielwerte bleiben im Browser; es werden keine Daten übertragen oder gebucht.

# Geräteverfügbarkeit und Datenfrische

Ein lokales OpenTelemetry-Beispiel für Produktionsdaten aus getrennten Systemen. Es zeigt, weshalb eine erfolgreiche Geräteabfrage noch keinen frischen Messwert beweist.

Vier fiktive Zustände laufen über OTLP/HTTP durch einen echten Collector. Es werden keine Maschinen, SPS oder Produktionssysteme angesprochen.

| Zustand | Geräteabfrage erfolgreich | Alter des letzten Messwerts |
|---|---:|---:|
| Frisch | 1 | 2 s |
| Erreichbar, Daten veraltet | 1 | 90 s |
| Abfrage fehlgeschlagen | 0 | 120 s |
| Erholt | 1 | 1 s |

## Ausführen

Python 3 und den OpenTelemetry Collector (`otelcol`) installieren. Geprüft wurde die offizielle Version 0.167.0 aus den [Collector Releases](https://github.com/open-telemetry/opentelemetry-collector-releases/releases/tag/v0.167.0).

```sh
python check.py --collector /pfad/zu/otelcol
```

Unter Windows etwa `python check.py --collector C:\\Tools\\otelcol.exe`. Der Test startet den Collector nur auf einem lokalen, zufällig gewählten Port, sendet vier synthetische OTLP-Metrikpakete und liest die exportierten Werte zurück. Temporäre Dateien und Prozess werden anschließend aufgeräumt. Bei Erfolg erscheint `"verified": true`. Ein Fehler beendet den Test mit einem von null verschiedenen Exitcode.

## Einordnung

`demo.device.up` beschreibt hier den Erfolg der letzten Abfrage. `demo.production.source_age` ist das Alter des letzten fachlichen Messwerts in Sekunden. Das sind bewusst eigene Beispielmetriken und keine zugesicherten OpenTelemetry-Standardnamen. Die beiden Signale sollten getrennt ausgewertet werden. Eine fehlende Messreihe ist ein weiterer Zustand und darf nicht automatisch als Null interpretiert werden.

Für den Betrieb sind Grenzwerte je Datenquelle, Qualitätskennzeichen, Zeitbasis, Abfrageintervall und Zugriffsschutz mit den Verantwortlichen festzulegen. Das Beispiel prüft weder ein Industrieprotokoll noch Maschinensicherheit.

Für ein eigenes Integrationsprojekt können Sie [die Anforderungen unverbindlich schildern](https://anesda-nord.de/projektanfrage?thema=software&utm_source=maschinenmeldungen-lernen&utm_medium=lernwerkzeug&utm_campaign=produktionssoftware-projektstart). Beispieldaten werden nicht automatisch übertragen.

Erstellt von Martin Keller, offengelegte KI-Assistenz von Anesda Nord. Alle Messwerte sind fiktiv.

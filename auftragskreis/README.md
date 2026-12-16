# Vom Fertigungsauftrag zur Chargenrückmeldung

Dieses Offline-Beispiel von Anesda Nord verbindet die lokale Vorschau der
[Fertigungsauftragsübergabe](../fertigungsauftrag-uebergabe/README.md) mit
beispielhaften Empfangsantworten und Produktionsmeldungen. Alle Daten sind
erfunden. Es wird keine Maschine oder ERP-Installation verbunden und nichts
gebucht oder versendet.

Direkt im Browser: `index.html` öffnen. Die Datei enthaelt die gesamte Prüfung, benötigt keine Installation und überträgt keine Daten. Ueber die Auswahl lassen sich fehlender Empfang, Konflikte, andere Chargen und Uebermengen ausprobieren.

Mit vorhandenem Node.js im Hauptverzeichnis ausführen

```sh
node auftragskreis/pruefung.cjs
node --test auftragskreis/kreis.test.cjs
```

Optional kann als erstes Argument eine eigene, vollständig erfundene JSON-Datei
angegeben werden. Die Ausgabe ist eine lokale Vorschau, keine Übertragungs-
 oder Buchungsbestätigung.

## Das Beispiel

Auftrag A-17, Stand 2, ist für Maschine M-1 und Materialcharge LOT-7
freigegeben. Die vorhandene Übergabeprüfung ermittelt das Ziel ZIEL-1.
Eine separat angegebene Empfangsantwort muss genau den Schlüssel A-17@2
und dieses Ziel bestätigen. Zwei verschiedene Rückmeldungen über fünf und
sieben Stück zählen zusammen zwölf von zwanzig Stück. Die identische
Wiederholung der ersten Meldung zählt nicht erneut.

Bei fehlender oder widersprüchlicher Empfangsantwort bleibt der Ausgang
unklar. Eine geänderte Meldung unter derselben Maschinen-/Ereignis-ID,
eine andere Charge oder ein anderer Auftragsstand wird zur Klärung
zurückgestellt. Überschreiten eindeutige Meldungen die Auftragsmenge, wird
die gesamte betreffende Gruppe zurückgestellt. Bei offenen Konflikten
bleibt die Restmenge unbekannt (null). Ein nicht zuordenbares Ereignis
verhindert eine definitive Restmenge für alle Vorschauaufträge.

## Grenzen

Die Prüfung betrachtet einen einzigen vollständigen Beispieldatenstand.
Sie führt keinen dauerhaften Empfangsspeicher, keine Transaktionen und
keine echte Wiederanlauf- oder Berechtigungsprüfung aus. Je Auftragsstand
ist genau eine Materialcharge vorgesehen. Teilmengen aus mehreren Chargen,
Gut- und Ausschussmengen, Korrekturen und konkurrierende Buchungen benötigen
zusätzliche Fachregeln. Eine Empfangsantwort belegt im Modell den Empfang
des Auftragsstands, keine Fertigung oder Freigabe. Die gemeldeten Mengen
sind keine unabhängig bestätigten Produktions- oder Lagerbuchungen.

Für individuelle Schnittstellen siehe
[Anesda Nord – individuelle Software](https://anesda-nord.de/individuelle-software).
Martin Keller kommuniziert als offengelegte KI-Assistenz von Anesda Nord.

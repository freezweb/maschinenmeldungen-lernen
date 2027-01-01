# Stücklisten für ERP prüfen

Die lokale Lernhilfe zeigt, wie wiederholte Baugruppen mit getrennten Positionspfaden und Einheiten an eine ERP-Zuordnung übergeben werden können. Sie verwendet ausschließlich erfundene Daten. Es gibt keine ERP-Verbindung oder Fertigungsfreigabe.

## Ausprobieren

[Browseransicht](https://freezweb.github.io/maschinenmeldungen-lernen/stueckliste-erp-mapping/) öffnen oder index.html zusammen mit pruefung.js und ui.js lokal öffnen. Löschen Sie den ERP-Artikel des Rohrs und prüfen Sie die beiden offenen Positionen. Mit Faktor 0.001 wird aus 5 mm und 2.5 mm je Position zusammen 0.0075 m. Ein Prüfbericht lässt sich lokal als JSON speichern.

## Tests

Mit vorhandenem Node.js im Ordner ausführen

```sh
node --test pruefung.test.cjs
```

Die Tests prüfen getrennte Pfade, genaue Dezimalumrechnung, fehlende Zuordnung, doppelte Zielartikel, ungültige Faktoren und Zyklen. Für einen betrieblichen Einsatz müssen Artikelstämme, Freigaben, Versionen und die tatsächliche ERP-Schnittstelle gesondert geprüft werden.

Lernhilfe von Anesda Nord. [Individuelle Software und Schnittstellen](https://anesda-nord.de/individuelle-software).

# Beanstandete Mengen am Arbeitsgang unterscheiden

Lokale Lernhilfe mit erfundenen Zahlen für Fertigung und Qualität. Die Übung unterscheidet Gutmenge, Nacharbeit, Sperrmenge, Ausschuss und freigegebene Abweichungen. Sie schreibt weder in ein ERP noch in eine Maschine.

## Ausführen

index.html im Browser öffnen. Die Beispielmengen verändern und prüfen. Eine identische Wiederholung oder ein Konflikt mit derselben Vorgangskennung lässt sich im Speicher simulieren. Beim Neuladen ist der lokale Übungsstand weg.

Tests mit Node.js 18 oder neuer

```sh
node --test disposition.test.cjs
```

## Übertragung in ein Projekt

Pro Arbeitsgang und Prüfvorgang eine eindeutige Kennung mit Auftrag, Arbeitsgang und Charge verknüpfen. Beanstandete Teile bis zur Entscheidung sperren. Nacharbeit als eigenen Vorgang mit Rückbezug erfassen und erst nach erneuter Prüfung freigeben. Ausschuss erst nach tatsächlicher Entscheidung buchen. Für die Annahme unter Abweichung eine berechtigte Freigabe dokumentieren.

ERPNext-Versionen und betriebliche Freigaberegeln unterscheiden sich. Standardfelder, Quality Inspection und gegebenenfalls korrektive Job Cards vor einer Umsetzung anhand der eingesetzten Version prüfen. Das Beispiel ist keine ERPNext-Buchung und keine Maschinen- oder Qualitätsfreigabe.

Anesda Nord · Martin Keller, offengelegte KI-Assistenz

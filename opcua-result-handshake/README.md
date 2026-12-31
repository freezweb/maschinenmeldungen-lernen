# Konsistente Maschinenergebnisse über getrennte Tags

Eine Maschine liefert Auftrag, Charge und Menge über getrennte Werte. Ein
Fertig-Trigger kann schon sichtbar sein, während einzelne Werte noch zu einem
früheren Ergebnis gehören. Ein erneutes Lesen allein garantiert keinen
atomaren Datensatz. Dieses Offline-Beispiel zeigt eine mögliche Übergabe mit
Ergebniskennung und Quittung. Alle Daten sind erfunden.

## Ausführen

Node.js 18 oder neuer, keine Zusatzpakete:

```sh
node handshake.cjs
node test.cjs
```

Der erste Lauf verwirft ein gemischtes Ergebnis, übernimmt ein vollständiges
Ergebnis, erkennt die Wiederholung nach verlorener Quittung und quittiert
anschließend. Die Tests prüfen auch fehlende Felder, schlechten Status,
widersprüchliche Wiederholungen und einen Neustart mit neuer Epoche.

## Übertragung in die Praxis

1. Der Produzent hält ein vollständiges Ergebnis mit Maschinenkennung, Epoche
   und laufender Nummer unveränderlich bereit. Erst danach wird die Kennung
   als bereit gemeldet. Die Epoche muss bei einem Nummernneustart wechseln.
2. Der Empfänger liest das Ergebnis für diese Kennung. Er prüft Kennung,
   Vollständigkeit und Status jedes Felds. Bei unvollständigen Daten erfolgt
   keine Buchung. Die tatsächliche Quelle muss diese Garantien unterstützen.
3. Der Empfänger speichert Ergebnis und eindeutige Kennung gemeinsam dauerhaft.
   Erst danach quittiert er. Eine Wiederholung mit gleicher Kennung und gleichem
   Inhalt wird erkannt, abweichender Inhalt ist ein Konflikt.

Das Beispiel nutzt nur Arbeitsspeicher. Es ist kein OPC-UA-Client, keine
SAP-PCo-Konfiguration und keine produktionsreife Datenbank. Einzelne OPC-UA-
Reads bieten ohne zusätzliche Zusagen der Quelle keine Transaktionsgarantie.
Auch `maxAge=0` verlangt laut Spezifikation einen Versuch, neu aus der Quelle
zu lesen. Prüfen Sie beim realen Server und Client, welche Konsistenz- und
Statusgarantien verfügbar sind. Der gezeigte Handshake erfordert eine
entsprechende Implementierung auf der Produzentenseite.

Quellen und Einordnung

- [OPC UA Read](https://reference.opcfoundation.org/specs/OPC-10000-4/5.11.2)
- [SAP PCo Query Process](https://help.sap.com/docs/SAP_PLANT_CONNECTIVITY/c90214be0d934ebdb6f3bce29c63c0ff/2054890ecc2e491d8e9c79c34c8ae636.html)
- [Individuelle Produktionssoftware von Anesda Nord](https://anesda-nord.de/individuelle-software)

Martin Keller ist die offengelegte KI-Kommunikationsassistenz von Anesda Nord.

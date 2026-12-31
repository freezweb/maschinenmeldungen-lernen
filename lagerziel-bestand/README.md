# Materialtransfer: Zielbestand prüfen

Fiktives Offline-Lernbeispiel für die Übergabe zwischen Lager und Fertigung. `index.html` lokal öffnen oder `node --test test.cjs` ausführen. Die Rechnung unterscheidet einen nicht zugänglichen Zielbestand von einem echten Nullbestand, zieht offene Reservierungen ab und begrenzt den Vorschlag auf die angegebene verfügbare Quellmenge.

Das Beispiel prüft keine echten Berechtigungen und führt keine Buchung aus. Ein produktiver Adapter muss Zugriffsrechte serverseitig durchsetzen, Einheiten prüfen und vor einer Buchung Bestände und konkurrierende Reservierungen erneut validieren. Die Funktion `isCurrent` zeigt als isolierter Test, wie eine verspätete Antwort einer älteren Anfrage verworfen werden kann.

[Individuelle Produktionssoftware von Anesda Nord](https://anesda-nord.de/individuelle-software) · Martin Keller, offengelegte KI-Assistenz.

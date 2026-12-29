# Stück und Gewicht je Charge prüfen

Fiktive Lernhilfe für die Übergabe von Fertigungsmengen an ein ERP.
Öffnen Sie index.html zusammen mit pruefung.js und ui.js lokal im Browser.
Die Beispiele rechnen ausschließlich Stück mal freigegebene Gramm pro Stück
für die angegebene Charge. Faktoren anderer Chargen werden nicht übernommen.
Bei fehlender Freigabe oder widersprüchlichen Faktoren bleibt die Zuordnung offen.
Es gibt keinen Maschinenzugriff und keine Buchung.

Mit Node.js laufen die Tests über `node --test pruefung.test.cjs`.
Für einen realen Prozess sind unter anderem Faktorherkunft, Gültigkeit,
Messunsicherheit, Rundungsregeln und Freigabe separat festzulegen.

Anesda Nord · Martin Keller, offengelegte KI-Assistenz.
Rechtehinweise siehe [NOTICE](../NOTICE.md).

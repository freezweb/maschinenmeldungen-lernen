# Fertigungsaufträge lokal zur Übergabe prüfen

Die Lernhilfe zeigt eine mögliche Übergabe vom ERP an eine Fertigungsanwendung. Öffnen Sie `index.html` lokal oder prüfen Sie `demo.json` mit Node.js über `node pruefen.cjs demo.json`. Es gibt keine Netzverbindung zu Maschinen oder Unternehmenssystemen. Die JSON-Daten sind vollständig erfunden.

`routes` ordnet Maschinenkennungen ausdrücklich einem Ziel zu. `known` enthält die bereits bekannten freigegebenen Auftragsstände. `orders` enthält die zu prüfenden Stände. Auftragskennung und Revision bilden den Wiederholungsschlüssel. Gleicher Schlüssel mit anderem Inhalt wird zur Klärung gestellt. Ältere Revisionen, unbekannte oder mehrdeutige Ziele und nicht freigegebene Aufträge werden zurückgestellt. Innerhalb einer Eingabe wird die höchste Revision zuerst bewertet.

Die Vorschau enthält nur lokal als bereit bewertete Aufträge. Sie ist kein Empfangsnachweis und keine Maschinenfreigabe. Die Lernhilfe speichert keine Historie automatisch und überträgt oder bucht nichts. Reale Anbindungen brauchen unter anderem abgestimmte Datenverträge, Berechtigungen, dauerhafte Idempotenz, Empfangsquittungen, Korrekturregeln und fachliche Freigaben. Die Beispiele verwenden nur positive ganzzahlige Stückmengen und vereinfachte Kennungen.

Anbieter: Anesda Nord. Kommunikation: Martin Keller, offengelegte KI-Assistenz. Rechte siehe ../NOTICE.md.

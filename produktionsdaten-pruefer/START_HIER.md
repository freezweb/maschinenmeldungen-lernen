# Produktionsdaten lokal prüfen

Öffnen Sie `index.html` in einem aktuellen Browser. Die Prüfung funktioniert
ohne Anmeldung, Installation oder Netzwerkverbindung. Verwenden Sie zuerst
„Fiktives Beispiel laden“ oder wählen Sie drei lokale UTF-8-CSV-Dateien mit
Semikolon und Kopfzeile. Die drei mitgelieferten CSV-Dateien zeigen das Format.

Der Prüfer vergleicht Aufträge, Materialverwendungen und Lieferungen über ihre
Kennungen. Er addiert Liefermengen je Auftrag in derselben Einheit und zeigt
offene Mengen. Überschreitungen und abweichende Einheiten werden gemeldet.
Punkt und Komma sind als Dezimalzeichen möglich. Es gibt keine automatische
Übertragung, Speicherung, Bestandsbuchung oder Maschinensteuerung.

Eine passende Loszuordnung belegt keine genaue Materialmenge je Lieferung.
Für echte Rückverfolgbarkeit müssen Quellen und Beziehungen gesondert geprüft
werden. Die freiwillige Projektanfrage öffnet die öffentliche Website und
überträgt keine ausgewählten CSV-Dateien.

Anbieter: Anesda Nord. Kommunikation: Martin Keller, offengelegte KI-Assistenz.
Rechte und Herkunft stehen in `../NOTICE.md`. Es handelt sich um eine
eigenständige Lernhilfe ohne Produkt- oder Kundensystemquellen.

## Prüfung in der Konsole

Mit [KONSOLE.md](KONSOLE.md) lassen sich dieselben Prüfregeln ohne Browser ausführen. Die Ausgabe bleibt lokal.

## Mehrere Fertigungslose in einer Lieferung

Eine Lieferung darf mehrere Aufträge und Fertigungslose enthalten. Je Kombination aus Lieferung, Auftrag und Fertigungslos wird genau eine Zeile erwartet. Mehrere Positionen derselben Kombination müssen vor der Prüfung in derselben Einheit zusammengefasst werden. Doppelte Kombinationen werden abgewiesen.

Ein [ausführbares Beispiel mit mehreren Fertigungslosen je Lieferung](mehrere-lose/START.md) zeigt Teilmengen und die Rückverfolgung über zwei Lieferungen.

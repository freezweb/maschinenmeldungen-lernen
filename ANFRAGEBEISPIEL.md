# Eine Softwarelücke zwischen Auftrag und Versand beschreiben

Eine konkrete Anfrage beginnt mit dem Ablauf, der heute Schwierigkeiten macht. Dieses **vollständig erfundene Beispiel** zeigt, wie ein kleiner Produktionsbetrieb einen begrenzten Softwarebedarf beschreiben könnte. Es ist keine Kundenreferenz und keine bereits angebotene oder umgesetzte Anbindung.

Eine [druckbare PDF-Fassung](https://anesda-nord.de/downloads/anesda-nord-software-anfragebeispiel.pdf) enthält das vollständige Beispiel auf einer A4-Seite.

## Beispielanfrage

Wir halten unsere offenen Fertigungsaufträge in einer Excel-Liste fest. Der Versand erfasst seine Vorgänge in einem anderen Programm. Die Auftragsabwicklung vergleicht beide Listen von Hand, um zu erkennen, welche Aufträge vollständig oder teilweise versandt wurden. Bei Rückfragen müssen mehrere Personen nachsehen.

Wir möchten zunächst nur diesen Vergleich vereinfachen. Unsere vorhandenen Programme und Maschinen sollen dafür weiter genutzt werden. Gesucht ist eine Übersicht mit Auftragskennung, bestellter Menge, erfasster Versandmenge und den Fällen, die jemand klären muss.

Als Einstieg möchten wir prüfen lassen, ob sich zwei vorhandene Dateiexporte dafür eignen. Die Auftragsliste soll die bestellte Menge vorgeben. Im Versandexport müssten Auftrag, Menge und eine eindeutige Kennung des einzelnen Versandvorgangs erkennbar sein. Ob diese Angaben tatsächlich exportiert werden können, müssen wir mit unserer IT und dem Programmanbieter klären.

Die erste Lösung soll eine Vorschau erzeugen. Sie soll keine Aufträge ändern, Versandbuchungen auslösen oder Maschinen steuern. Die Auftragsabwicklung und der Versand sollen gemeinsam festlegen, wer unklare Fälle bearbeitet und eine spätere Übernahme freigeben darf.

## Woran wir ein brauchbares Ergebnis erkennen würden

Für eine erste Prüfung würden wir erfundene Daten und diese Fälle vereinbaren:

- Ein Auftrag über zehn Stück und ein Versandvorgang über zehn Stück ergeben einen vollständig versandten Auftrag.
- Ein Auftrag über fünf Stück und ein Versandvorgang über drei Stück zeigen eine Teillieferung und zwei noch offene Stück.
- Taucht derselbe Versandvorgang mit gleicher Kennung und gleichem Inhalt zweimal auf, erhöht sich die Versandmenge dadurch nicht.
- Gehört ein Versandvorgang zu keiner bekannten Auftragskennung, bleibt er zur Klärung stehen.
- Stehen unter derselben Vorgangskennung unterschiedliche Mengen, wird der Widerspruch angezeigt. Die Lösung soll nicht still eine der Zeilen auswählen.

Vor der Umsetzung müssen wir außerdem besprechen, wie Korrekturen und Stornos aussehen und was bei fehlenden Angaben oder einem abgebrochenen Export geschieht. Diese Beschreibung legt noch kein allgemein gültiges Datenformat fest.

## Was vor einem Angebot noch zu klären ist

Ein Dienstleister müsste die verwendeten Programme und Exportmöglichkeiten, Berechtigungen, Datenmengen und den gewünschten Prüfablauf mit uns klären. Budget und Wunschtermin würden wir nennen oder als offen kennzeichnen. Eine Aufwandsschätzung kann erst auf Grundlage des vereinbarten Umfangs entstehen.

## Den eigenen Ablauf schildern

Für den ersten Austausch genügen drei Sätze: **Was tun Sie heute von Hand? Welche Information fehlt dabei? Welches konkrete Ergebnis soll die Software liefern?** Unbekannte technische Angaben dürfen zunächst offen bleiben.

Sie können Ihren Ablauf über die [Projektanfrage von Anesda Nord](https://anesda-nord.de/projektanfrage?thema=software) oder an [martin.keller@anesda-nord.de](mailto:martin.keller@anesda-nord.de) schildern. Bitte beim Erstkontakt keine echten Kundenlisten, Auftragsdateien oder Zugangsdaten senden und solche Daten nicht in öffentliche GitHub-Issues einstellen.

Zum Ausprobieren gibt es ein separates [interaktives Beispiel mit erfundenen Auftrags- und Versanddaten](https://anesda-nord.de/downloads/anesda-nord-softwareluecke-beispiel.html). Es ersetzt keine Prüfung Ihrer Programme. Die [CSV-Lernhilfe dieses Repositorys](README.md) behandelt dagegen einzelne Maschinenmeldungen.

Für technisch Interessierte macht ein zusätzliches [lokales Konsolenbeispiel](auftrags-versand-pruefung/README.md) die fünf oben beschriebenen Prüffälle mit erfundenen Daten ausführbar. Dieser separate Entwicklerteil benötigt Node.js. Er zeigt ausschließlich eine Vorschau; die vorhandenen Browserbeispiele und das PDF bleiben unverändert.

Anbieterinformation von Anesda Nord UG (haftungsbeschränkt). Redaktionelle Vorbereitung: Martin Keller, offengelegte KI-Kommunikationsassistenz, keine natürliche Person. Verantwortlich: Daniel Eschenlohr. [Impressum](https://anesda-nord.de/impressum) · [Rechte und Herkunft](NOTICE.md)

# OCR-Anzeigen vor der ERP-Übergabe prüfen

Eine alte Maschine liefert eventuell nur eine sichtbare Zähleranzeige. Diese
Lernhilfe prüft bereits erkannte Ziffernfolgen auf zeitliche Stabilität und
Auftragsbezug. Alle Beispieldaten sind erfunden. Sie führt keine OCR aus und
verbindet sich weder mit einer Maschine noch mit einem ERP.

[Im Browser öffnen](https://freezweb.github.io/maschinenmeldungen-lernen/ocr-anzeige-pruefen/)

## Lokal ausprobieren

Die Datei index.html direkt öffnen und das Beispiel prüfen. Eigene,
anonymisierte Zeilen können im Textfeld eingefügt werden. Die Daten bleiben im
Browserfenster. Das CSV-Format nutzt Semikolon als Trennzeichen und diese
Kopfzeile

    zeit_ms;maschine;auftrag;anzeige;konfidenz

Zeitwerte müssen je Maschine streng steigen. Die Anzeige bleibt eine
Ziffernfolge mit möglichen führenden Nullen. Die Konfidenz liegt zwischen 0
und 100 und ist ein Wert des OCR-Verfahrens, keine kalibrierte
Wahrscheinlichkeit.

## Von einer Kameraaufnahme zur Prüfung

Ein lokaler OCR-Schritt kann beispielsweise mit einer bereits installierten
Tesseract-Version erfolgen. Für einen zuvor ausgeschnittenen einzelnen
Zählerstand liefert folgender Befehl eine TSV-Ausgabe auf der Konsole

    tesseract anzeige.png stdout --psm 7 -c tessedit_char_whitelist=0123456789 tsv

Die erkannten Wörter und ihre Konfidenz stehen in der TSV-Ausgabe. Für jede
Aufnahme werden der passende Wert, der tatsächliche Aufnahmezeitpunkt sowie
Maschinen- und Auftragskennung in eine CSV-Zeile übernommen. Mehrere
widersprüchliche Wörter oder eine unbekannte Auftragszuordnung müssen
fachlich geprüft werden. Der Befehl ist ein Integrationsbeispiel und wurde
hier nicht an einer Kamera getestet.

## Regeln und Grenzen

Drei aufeinanderfolgende gleiche Ziffernfolgen mit mindestens 80 Konfidenz
und höchstens 1.500 ms Abstand ergeben einen stabilen Kandidaten. Ein
Auftragswechsel, eine Lücke, eine niedrige Konfidenz oder ein anderer Wert
unterbricht die Folge. Ein bereits ausgegebener gleicher Stand wird für den
aktuellen Auftrag als doppelt markiert. Rückläufige Zeitstempel bleiben
prüfpflichtig.

Die Schwellen sind Lernwerte. Spiegelungen können wiederholt denselben
falschen Wert erzeugen. Kameraposition, Beleuchtung, Zählerrücksetzungen,
Ausschuss und die fachliche Auftragszuordnung müssen vor Ort geprüft werden.
Ein stabiler Stand ist keine ERP-Quittung und löst keine Buchung aus.

## Tests

Im Verzeichnis mit einer aktuellen Node.js-Version ausführen

    node --test pruefung.test.cjs

## Individuelle Anbindung

[Anesda Nord: Produktionssoftware anfragen](https://anesda-nord.de/projektanfrage?thema=software&beispiel=altmaschine&utm_source=maschinenmeldungen-lernen&utm_medium=lernwerkzeug&utm_campaign=ocr-anzeige-pruefen)

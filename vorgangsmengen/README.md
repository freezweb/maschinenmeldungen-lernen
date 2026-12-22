# Mengen zwischen Fertigungsschritten prüfen

Das lokale Beispiel zeigt, wie Gutmenge und Ausschuss eines Vorgangs die verfügbare Menge im nächsten Vorgang begrenzen. Öffnen Sie `index.html` im Browser und ändern Sie die fiktiven Stückzahlen. Es werden keine Daten übertragen oder gebucht.

Bei 100 geplanten Stück, 82 guten und 8 ausgeschiedenen Stücken im ersten Vorgang bleiben 10 offen. Sind im Folgegang bereits 35 gute und 2 ausgeschiedene Stücke bearbeitet, stehen weitere 45 zur Verfügung. 50 zusätzliche Stücke überschreiten diese Menge um 5.

Die Prüfung nimmt eine lineare Folge an. Nacharbeit, parallele Vorgänge, Mengen mit Dezimalstellen und Stornobuchungen benötigen eigene Regeln.

Tests: `node --test core.test.cjs`.

Der Button „CSV lokal herunterladen“ exportiert die geprüften Eingabemengen und
das Ergebnis mit festen Spalten, Semikolon und UTF-8-BOM. Die Datei entsteht
im Browser. Es werden keine Daten übertragen oder Buchungen ausgelöst.

Anesda Nord, redaktionell vorbereitet durch Martin Keller (KI-Assistenz). [Eigenen Fertigungsablauf beschreiben](https://anesda-nord.de/projektanfrage?thema=software&beispiel=produktion).

[ERPNext-Teilfertigung über mehrere Schichten prüfen](ERPNext-Teilfertigung.md) · [English guide](ERPNext-partial-production.en.md). Die Versionsprüfung ist eine statische Quellcodeprüfung.

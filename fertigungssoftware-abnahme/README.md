# Individuelle Fertigungssoftware abnehmen

Eine technische Prüfliste für produzierende Betriebe, die Aufträge, Maschinenmeldungen und Chargen über getrennte Systeme führen. Die Beispiele sind erfunden. Die Prüfliste kann in eine Leistungsbeschreibung übernommen und an den tatsächlichen Prozess angepasst werden.

## Vor der Umsetzung

Für jedes Datenfeld eine verantwortliche Stelle und ein führendes System festlegen. Dazu gehören Auftragskennung, Revision, Freigabestatus, Zielmaschine, Stückzahl, Einheit und die Kennungen der verwendeten und erzeugten Chargen. Vereinbaren, ob eine Meldung eine Beobachtung, eine Freigabe oder eine Buchung darstellt. Alte Maschinen können unterschiedliche Informationen bereitstellen. Fehlende Werte müssen sichtbar bleiben.

## Prüffälle für die Abnahme

| Fall | Eingabe oder Situation | Erwartetes Ergebnis |
| --- | --- | --- |
| Freigabe | Auftrag ohne Freigabe an eine bekannte Maschine senden | Keine Übergabe. Der Grund ist für die zuständige Person sichtbar. |
| Ziel | Freigegebenen Auftrag mit unbekannter Maschinenkennung übergeben | Keine automatische Auswahl einer anderen Maschine. Der Auftrag bleibt zur Klärung stehen. |
| Wiederholung | Dieselbe Auftragskennung mit derselben Revision und denselben Daten erneut übertragen | Der bereits empfangene Stand ist erkennbar. Es entsteht keine zweite fachliche Buchung. |
| Änderung | Gleiche Kennung und Revision, aber andere Stückzahl | Konflikt anzeigen und den Stand vor einer weiteren Verarbeitung klären. |
| Chargenteilung | Eine Mischcharge in zwei Teilchargen aufteilen, eine davon nacharbeiten | Die Rückverfolgung einer Lieferung zeigt nur die verknüpften Vorgänge. Ein fehlender Zusammenhang bleibt ungeklärt. |
| Mengen | Ein- und Ausgang sowie Ausschuss in unterschiedlichen Einheiten melden | Einheiten und Umrechnungen prüfen. Nicht vergleichbare Mengen nicht addieren. |
| Unklarer Empfang | Die Verbindung endet nach der Übertragung ohne eindeutige Quittung | Den gespeicherten Empfangsstand prüfen, bevor eine Wiederholung freigegeben wird. |

## Nachweis und Verantwortung

Für jeden Prüffall die Eingabedaten, das erwartete Ergebnis, die tatsächliche Antwort und die zuständige Person festhalten. Bei einem Konflikt klären, wer Daten korrigieren darf und wie eine neue Revision freigegeben wird. Eine lokale Vorschau bestätigt keinen Empfang an einer Maschine. Die Abnahme muss den tatsächlichen Datenweg und die vereinbarten Berechtigungen prüfen.

## Lokale Beispiele

Die folgenden Lernhilfen verwenden ausschließlich erfundene Daten. Sie verbinden keine Maschinen und buchen keinen Bestand.

- [Auftragsübergabe](../fertigungsauftrag-uebergabe/README.md) prüft Freigabe, Ziel und Revision.
- [Chargenwege](../chargen-pruefung/README.md) zeigt ausdrücklich erfasste Beziehungen vorwärts und rückwärts.
- [Chargenbilanz](../chargenbilanz/README.md) prüft Mengen unter den dokumentierten Beispielregeln.

Anbieter der Lernhilfen ist Anesda Nord. Die Kommunikation erfolgt durch Martin Keller, offengelegte KI-Assistenz für Kommunikation und Öffentlichkeitsarbeit.

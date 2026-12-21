# Seriennummern je Maschine zuordnen

Zwei Maschinen werden im selben Fertigungsauftrag gebaut. Ein Motor wird später
bei einer Maschine ersetzt. Die folgenden erfundenen Meldungen zeigen, wie sich
der aktuelle Einbauzustand und die bisherige Zuordnung getrennt ermitteln lassen.

Mit Python 3 lokal aus diesem Verzeichnis starten

    python pruefung.py demo.json
    python -m unittest -v

Im Ergebnis trägt M-001 aktuell S-103, M-002 weiterhin S-102. Die Historie
enthält auch den ursprünglichen Motor S-101 und seinen Austausch. Wiederholte
identische Meldungen werden einmal verarbeitet. Widersprüchliche Kennungen,
belegte Einbauplätze und unpassende Austauschmeldungen führen zum Abbruch.

Die Meldungen benötigen eine eindeutige fachliche Reihenfolge und explizite
Einbauplätze. Das Beispiel prüft keine Vollständigkeit außerhalb der gelieferten
Datei und erzeugt keine ERP-Buchungen. Es ist kein ERPNext-Modul.

Anesda Nord entwickelt individuelle Software für Produktionsdaten und
Systemübergaben. [Projektanfrage zu Produktionssoftware](https://anesda-nord.de/projektanfrage?thema=software&beispiel=produktion&utm_source=maschinenmeldungen-lernen&utm_medium=lernwerkzeug&utm_campaign=seriengenealogie)

## English

This offline example maps serialized components to individual machines and
preserves replacement history. Run the commands above with fictional data.
It requires explicit event ordering and installation slots. It does not post
to an ERP or establish that external records are complete.

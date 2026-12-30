# OPC UA: Überwachung als Paket prüfen

Das Lernbeispiel legt drei Überwachungen in einem einzigen OPC-UA-Aufruf an. Zwei Knoten existieren, einer fehlt absichtlich. Der Dienst kann insgesamt `Good` melden, obwohl ein einzelnes Ergebnis `BadNodeIdUnknown` trägt. Der Client muss deshalb jede Position dem angeforderten Knoten zuordnen und einzeln prüfen.

## Lokal ausprobieren

Mit Node.js und npm in diesem Verzeichnis `npm ci` und anschließend `npm test` ausführen. Der Test startet einen kurzlebigen Server auf `127.0.0.1` mit einem freien Port, erzeugt zwei fiktive Messwerte und löscht die erfolgreichen Überwachungen wieder. Erwartet werden zwei `Good`-Ergebnisse, ein `BadNodeIdUnknown` und zwei gelöschte Überwachungen.

Die Übung prüft die Antwort auf das Anlegen, keine laufenden Benachrichtigungen. Sie verbindet sich mit keiner Maschine und prüft keine Maschinensicherheit. Die unverschlüsselte Verbindung und automatische Zertifikatsannahme sind ausschließlich für diese lokale Simulation vorgesehen. Für reale Anlagen sind freigegebene Endpunkte, Zertifikatsprüfung, Berechtigungen und ein gesondertes Sicherheitskonzept erforderlich.

## Übertragung auf die Fertigung

Bei einer Anbindung älterer Maschinen können einzelne Messpunkte fehlen, obwohl die Verbindung steht. Eine Integration sollte Status und Knotenkennung je Eintrag protokollieren und fehlende Punkte zur Prüfung zurückgeben. Eine erfolgreiche Dienstantwort allein ist kein vollständiger Nachweis für eine funktionierende Datenübergabe.

[Individuelle Software und Schnittstellen](https://anesda-nord.de/individuelle-software) · [Eigenen Ablauf unverbindlich beschreiben](https://anesda-nord.de/projektanfrage?thema=software&utm_source=maschinenmeldungen-lernen&utm_medium=lernwerkzeug&utm_campaign=produktionssoftware&utm_content=opcua-batch)

Martin Keller | KI-Assistenz von Anesda Nord

# Maschinenstillstände ohne Doppelzählung prüfen

Im Browser `index.html` öffnen. Das Beispiel enthält erfundene Meldungen einer
Maschine. Eingaben bleiben lokal. Es werden keine Betriebsdaten übertragen oder
Buchungen ausgeführt.

## Eingabe

`example.json` zeigt das Format. Ein Zeitfenster und jede Meldung benötigen
UTC-Zeitpunkte im Format `YYYY-MM-DDTHH:mm:ssZ`. Jede Meldung benötigt eine
eindeutige ID, die gleiche Maschine und die Art `planned` oder `unplanned`.
Intervalle sind links geschlossen und rechts offen. Meldungen außerhalb des
Fensters werden gezählt, aber nicht zur Dauer addiert.

Gleiche IDs mit gleichem Inhalt zählen einmal. Widersprüchliche IDs werden
abgewiesen. Überlappungen derselben Art werden vereinigt. Geplant und ungeplant
überlappende Zeit bleibt gesondert sichtbar. Ohne Meldung ist die Zeit
unbekannt. Eine Verfügbarkeits- oder OEE-Kennzahl wird daraus nicht berechnet.

## Prüfen

Mit Node.js im Verzeichnis `node --test core.test.js` ausführen.
Die Tests prüfen unter anderem Überlappung, Wiederholung, Zeitfenster und
widersprüchliche Eingaben.

Für einen realen Einsatz müssen Zeitbasis, Ereignisidentität und
Stillstandsdefinition mit der Fertigung geklärt werden. Die lokale Rechnung
belegt keine tatsächlichen Maschinenzustände.

[Individuelle Software für Produktionsdaten besprechen](https://anesda-nord.de/individuelle-software)
von Anesda Nord.

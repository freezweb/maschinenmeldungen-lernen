# Stücklisten nach Zweck und Datum auswählen

Dieses lokale Lernbeispiel verwendet ausschließlich erfundene Daten. Es zeigt eine mögliche Regel für die Auswahl einer Stückliste. Es verbindet sich mit keinem ERP und gibt keine Fertigung frei. Es beschreibt keine zugesicherte Funktion eines bestimmten ERP-Produkts.

## Prüfen

Mit Node.js im entpackten Ordner `node --test auswahl.test.mjs` ausführen. Die Tests zeigen die inklusive Datumsgrenze, getrennte Verwendungszwecke, fehlende Freigaben und überlappende Zeiträume.

Die Beispielregel betrachtet nur freigegebene Stücklisten des Artikels und des angefragten Zwecks. Eine passende datierte Version geht vor einem undatierten Standard. Mehrere passende datierte Versionen ergeben einen Klärungsfall. Ohne passenden Standard bleibt die Auswahl offen. Die Grenzen gelten jeweils einschließlich.

Für eine betriebliche Umsetzung sind unter anderem die zuständige Freigabe, die Bedeutung des Stichtags, vorhandene Aufträge und die Behandlung von Ausnahmen gesondert festzulegen. Bestehende Aufträge werden hier nicht geändert.

Lernhilfe von Anesda Nord. Alle Kennungen und Daten sind erfunden.

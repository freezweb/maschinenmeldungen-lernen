# SPS-Tag-Zuordnung vor der Softwareübergabe prüfen

Das kostenlose Lernwerkzeug vergleicht exportierte Tag-Zuordnungen mit einem einfachen Feldvertrag. Es markiert doppelte Zielfelder, widersprüchliche Quellmetadaten, abweichende Typen und Einheiten. Mehrere verschiedene Zielfelder für denselben konsistent beschriebenen Quelltag sind möglich.

Öffnen Sie [das Werkzeug](index.html), laden Sie die Beispieldaten oder öffnen Sie eine eigene CSV-Datei. Der Bericht lässt sich lokal als CSV speichern. Es werden keine Daten übertragen. Die Beispieldaten sind erfunden. Es werden keine SPS, Maschinen oder ERP-Systeme angesprochen.

## CSV-Vertrag

Die Kopfzeile enthält genau diese sechs Spalten, in beliebiger Reihenfolge.

```csv
source_tag;target_field;source_type;target_type;source_unit;target_unit
P01.Temp;process.temperature;float32;float32;°C;°C
P01.Count;order.count;int32;int32;pcs;pcs
```

Komma und Semikolon werden unterstützt, ebenso zitierte Felder. Typen sind bool, int32, int64, float32, float64, string und timestamp. Einheiten müssen übereinstimmen oder auf beiden Seiten leer sein. Typ- und Einheitenumwandlungen erfordern eine gesonderte fachliche Prüfung. Es werden keine Werte konvertiert. Groß- und Kleinschreibung ist relevant. Die Grenze liegt bei 1.000.000 Zeichen und 10.000 Datenzeilen.

Die Prüfung bestätigt weder die tatsächliche Tag-Existenz noch die Funktion oder Sicherheit einer Anlage. Sie ersetzt keine Freigabe für eine produktive Integration.

## Lokale Tests

Mit Node.js 20 oder neuer aus diesem Verzeichnis

```sh
node --test test.cjs
```

Anesda Nord entwickelt individuelle Produktionssoftware und Schnittstellen. [Konkreten Bedarf unverbindlich beschreiben](https://anesda-nord.de/projektanfrage?thema=software&beispiel=systeme&utm_source=maschinenmeldungen-lernen&utm_medium=lernwerkzeug&utm_campaign=sps-tag-zuordnung).

Erstellt für Anesda Nord von Martin Keller, offengelegte KI-Assistenz. Rechte und Herkunft siehe [NOTICE](../NOTICE.md).

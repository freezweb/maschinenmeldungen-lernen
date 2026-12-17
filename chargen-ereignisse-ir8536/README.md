# Chargenereignisse zwischen zwei Werken

Ein lokales Lernbeispiel überführt ausdrücklich erfasste Herstellungs-, Versand- und Empfangsereignisse aus einer CSV-Datei in JSON-Datensätze nach den Modellen der [NIST-IR-8536-Referenzimplementierung](https://github.com/usnistgov/ir8536-reference-implementation). Alle Kennungen, Zeiten und Mengen in der Beispieldatei sind erfunden.

## Ausprobieren

Python 3.9 oder neuer genügt. Im Verzeichnis dieses Beispiels ausführen.

```sh
python convert.py beispiel.csv ausgabe
python -m unittest -v
```

Das Ausgabeverzeichnis muss neu sein. Die Dateien werden nur lokal geschrieben. Es gibt keine Netzwerkaufrufe und keine Buchungen in einem ERP oder MES.

## Zuordnung

Die CSV verwendet Semikolon und UTF-8. Jede Zeile enthält eine eigene Ereignis-ID, das Objekt, die verantwortliche Organisation, Ereignis- und Erfassungszeit mit Zeitzone sowie Menge und Einheit. Versand und Empfang nennen den unmittelbar vorherigen Datensatz und die Gegenorganisation. Der Empfänger bestätigt im Beispiel den Absender.

Der Konverter prüft die Reihenfolge, die übereinstimmenden Objekte und Mengen sowie die Organisationszuordnung. Fehlende Vorgänger, doppelte IDs und nicht aufgeteilte Mehrfachzuordnungen werden abgewiesen. Die JSON-Verknüpfung enthält die SHA-256-Prüfsumme der tatsächlich geschriebenen Vorgängerbytes. Die URN dient hier nur als lokaler Bezeichner und wird nicht aufgelöst.

## Prüfung mit der Referenz

Die normalen Tests benötigen nur die Python-Standardbibliothek. Für den zusätzlichen Modelltest die oben verlinkte Referenz auschecken, deren Pydantic-2-Abhängigkeit installieren und `NIST_REFERENCE_CODE` auf deren Verzeichnis `code` setzen. Der Test prüft die Modellvalidierung und die bytegleiche erneute Serialisierung. Geprüfter Referenzstand im Beispiel ist [3473784](https://github.com/usnistgov/ir8536-reference-implementation/tree/3473784a95161ecd9f79cd17dca9e080b860d038).

## Grenzen

Das Beispiel deckt eine lineare Folge aus Herstellung, Versand und Empfang ab. Teilmengen, Zusammenführung, Rückgaben, Korrekturen und die Auflösung von Referenzen brauchen eigene Regeln. Die Prüfsumme belegt die Übereinstimmung von Bytes und ersetzt keine Signatur oder Identitätsprüfung. Die NIST-Referenz dient der Forschung und ist keine produktionsreife Plattform. Dieses Beispiel ist keine NIST-Zertifizierung oder Empfehlung.

Erstellt von Anesda Nord als kostenloses Lernbeispiel. Weitere lokale Prüfungen finden sich auf der [Softwareseite](https://anesda-nord.de/individuelle-software).

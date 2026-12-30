# Mehrere Ausgangschargen vor der Fertigung planen

Offline-Referenz für eine individuelle Schnittstellenprüfung. Ein Auftrag
enthält vorab festgelegte Chargen und Bruttomengen. Eine Jobkarte meldet
Chargenkennung, Mitarbeiterkennung, Gutmenge und Prozessverlust zurück.
Alle Angaben sind erfunden, alle Mengen ganzzahlige Stückzahlen.

Mit Node.js aus dem Hauptverzeichnis ausführen

```sh
node mehrfachchargen-45911-20261218/pruefung.cjs
node --test mehrfachchargen-45911-20261218/pruefung.test.cjs
```

Optional kann eine eigene JSON-Datei nach dem Muster von `demo.json` als
erstes Argument angegeben werden. Die Vorschau ordnet nur ausdrücklich
gemeldete Gutmengen einer Charge zu. Prozessverlust wird getrennt ausgewiesen.
Identische Jobkarten werden einmal berücksichtigt. Widersprüchliche
Kennungen oder überhöhte Mengen halten die betroffenen Chargen zurück.
Eine Teilmeldung allein erzeugt keine Transfer-Vorschau.

Das ist keine ERPNext-Erweiterung und führt keine Buchung oder
Maschinenanbindung aus. Für eine echte Umsetzung müssen Work Order und
Job Card, Berechtigungen, Mengeneinheiten, Korrekturen, Zeitfolge,
Qualitätsfreigaben und Stock Entry mit den jeweiligen Fachverantwortlichen
abgestimmt werden. Die Vorschau ersetzt keine Bestandsprüfung oder
transaktionale Buchung im ERP.

Erstellt von Anesda Nord. Weitere Informationen zu
[individueller Software](https://anesda-nord.de/individuelle-software).

Für einen eigenen Ablauf mit mehreren Ausgangschargen können Sie [eine Software-Schnittstelle unverbindlich anfragen](https://anesda-nord.de/projektanfrage?beispiel=charge&thema=software&utm_source=maschinenmeldungen-lernen&utm_medium=lernwerkzeug&utm_campaign=produktionssoftware&utm_content=mehrfachchargen-45911). Bitte keine vertraulichen Betriebsdaten mitsenden.

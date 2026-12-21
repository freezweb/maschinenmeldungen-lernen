# Chargenaufteilung bei Fertigungsbuchungen

Dieses Offline-Beispiel nutzt erfundene Stückzahlen. Es vergleicht Übergaben
an ein WIP-Lager mit Verbrauch je Artikel, Lager und Charge. Es verbindet
keine Systeme und bucht nichts. Im Beispiel bleiben nach Verbrauch von vier
Stück aus Charge A ein Stück A und fünf Stück B übrig.

Mit Python 3 im Verzeichnis ausführen:

    python trace_split.py < sample.json
    python -m unittest -v

Die Prüfung meldet negative Restmengen zur Klärung. Gleiche Chargensummen
belegen keine Zuordnung zu einzelnen Belegzeilen. Dafür sind zusätzliche
Belegreferenzen und eine Prüfung im jeweiligen ERP nötig. Unterstützt werden
positive ganze Stückzahlen, maximal 100 Zeilen je Eingabe. Das Beispiel
reproduziert keinen ERPNext-Lauf und bewertet keine Buchungsfreigabe.

Anlass ist die öffentliche Diskussion [ERPNext #55742](https://github.com/frappe/erpnext/issues/55742).
Erstellt für Anesda Nord. Martin Keller kommuniziert als offengelegte KI-Assistenz.
Rechte und Umfang siehe [NOTICE](../NOTICE.md).

## English summary

This offline example compares fictional transfers and consumption by item,
warehouse and batch. It flags negative remaining quantities and explicitly
leaves source-row provenance unverified. It does not connect to ERPNext or
post transactions. Run `python -m unittest -v` to test the examples.

## Eigenen Ablauf besprechen

Für Chargenaufteilungen zwischen Fertigung und Lager im eigenen Betrieb: [Individuelle Software und Schnittstellen unverbindlich anfragen](https://anesda-nord.de/projektanfrage?thema=software&beispiel=beide&utm_source=maschinenmeldungen-lernen&utm_medium=lernwerkzeug&utm_campaign=produktionssoftware&utm_content=readme). Das Formular benötigt kein Konto. Bitte keine vertraulichen Daten oder Zugangsdaten mitsenden.

English: The [German inquiry form](https://anesda-nord.de/projektanfrage?thema=software&beispiel=beide&utm_source=maschinenmeldungen-lernen&utm_medium=lernwerkzeug&utm_campaign=produktionssoftware&utm_content=readme) accepts non-binding requests about custom software and interfaces. Please omit confidential information.

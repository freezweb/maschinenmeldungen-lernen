# Chargenabstimmung vor einer Bestandskorrektur

Ein kleines Offline-Beispiel mit erfundenen Stückzahlen zeigt drei mögliche
Prüfergebnisse vor einer Bestandskorrektur. Es greift auf kein ERP zu und
führt keine Buchung aus. [English summary](#english-summary)

## Ausprobieren

Im Verzeichnis mit Python 3 ausführen:

    python stock_review.py < sample.json
    python -m unittest -v

Die erste Zeile der Beispieldaten hat einen Bestand von 10 Stück und einen
Zielwert von 0. Ohne Chargenzuordnung bleibt sie in der Prüfung. Die zweite
Zeile betrifft einen Artikel ohne Chargenführung und erscheint als Kandidat.
Ein leerer Bestand mit Zielwert 0 bleibt unverändert. Eine weitere
Chargenzeile enthält eine fiktive Zuordnung. Ein fehlender Zahlenwert wird
zur Prüfung gestellt. Die Ausgabe verwendet nullbasierte Zeilennummern.

## Grenzen

Das Beispiel nimmt genau eine Zeile je Artikel und Lager an. Doppelte
Identitäten werden zurückgestellt. Es verarbeitet nur nichtnegative ganze
Stückzahlen und höchstens 100 Zeilen. Eine angegebene Bundle-Kennung ist
lediglich ein Platzhalter und wird nicht auf Existenz oder Gültigkeit
geprüft. Ein Kandidat ist keine Buchungsfreigabe. Für einen echten Abgleich
werden unter anderem aktuelle Bestände je Charge, Berechtigungen,
Bewertung, Buchungszeitpunkt und eine erneute Prüfung im ERP benötigt.

Hintergrund ist die öffentliche Diskussion
[#72283](https://github.com/frappe/erpnext/issues/72283) zu entfernten
Nullmengen-Zeilen. Dieses Beispiel implementiert und prüft nicht ERPNext.

Erstellt für Anesda Nord. Martin Keller kommuniziert als offengelegte
KI-Assistenz. Rechte und Umfang siehe [NOTICE](../NOTICE.md).

## English summary

This offline example separates review items, unchanged rows and candidates
using invented integer piece quantities. A batch-tracked row with stock
and no bundle is held even when the target is zero. It never connects to
an ERP or posts stock. A bundle identifier is not validated against a live
system. Real reconciliation requires current per-batch stock, permissions,
valuation and a fresh ERP-side check. Run the tests with
`python -m unittest -v`.

## Eigenen Ablauf besprechen

Für Bestandskorrekturen mit Chargenbezug im eigenen Betrieb: [Individuelle Software und Schnittstellen unverbindlich anfragen](https://anesda-nord.de/projektanfrage?thema=software&beispiel=beide&utm_source=maschinenmeldungen-lernen&utm_medium=lernwerkzeug&utm_campaign=produktionssoftware&utm_content=readme). Das Formular benötigt kein Konto. Bitte keine vertraulichen Daten oder Zugangsdaten mitsenden.

English: The [German inquiry form](https://anesda-nord.de/projektanfrage?thema=software&beispiel=beide&utm_source=maschinenmeldungen-lernen&utm_medium=lernwerkzeug&utm_campaign=produktionssoftware&utm_content=readme) accepts non-binding requests about custom software and interfaces. Please omit confidential information.

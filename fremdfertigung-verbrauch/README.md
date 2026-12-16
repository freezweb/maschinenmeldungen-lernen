# Materialverbrauch bei Fremdfertigung prüfen

Ein gemeinsamer Materialvorrat beim Dienstleister kann mehreren Aufträgen dienen. Eine Lieferung an den Dienstleister beweist deshalb noch keinen Verbrauch für einen bestimmten Auftrag. Das Beispiel trennt Versand, tatsächlich zugeordneten Verbrauch und ungenutzt zurückgesandtes Material.

## Ausprobieren

Node.js genügt. Im entpackten Ordner ausführen

```sh
node pruefen.cjs beispiel.json
node pruefen.cjs --test
```

Die Daten sind erfunden. Alle Mengen sind ganze Gramm. Es gibt keine Netzwerkverbindung und keine Buchung. Im Beispiel verbraucht A-101 tatsächlich 29.700 g gegenüber geplanten 30.660 g. Für A-103 fehlt eine Verbrauchsmeldung. Das Ergebnis bleibt `null`. Eine ausdrücklich gemeldete Null wäre ein eigener gültiger Messwert.

## Was die Prüfung zeigt

- Jede Ereignis-ID wird einmal gezählt. Gleiche fachliche Daten mit derselben ID sind eine Wiederholung. Widersprüchliche Daten unter derselben ID stoppen die Prüfung.
- Verbrauch braucht einen bekannten Auftrag, Material und Charge. Der gemeinsame Vorrat bleibt je Material und Charge getrennt.
- Der rechnerische Rest ist Versand minus ungenutzte Rückgabe minus erfasster Verbrauch. Ein negativer Rest wird zur Klärung markiert. Fehlende Meldungen können den Rest unvollständig machen.
- Planabweichungen sind Ist minus Soll. Die Prüfung gibt weder Material frei noch bewertet sie Lagerbestand, Kosten oder eine Rechnung.

## Für eine echte Schnittstelle

Vorab klären, wer Verbrauch je Auftrag bestätigt, welche Einheit und Rundung gelten und wie Korrekturen, Stornos, Retouren und verspätete Meldungen behandelt werden. Originalereignisse und ihre Korrekturbezüge müssen erhalten bleiben. Das Beispiel unterstützt keine Stornos oder automatischen ERP-Buchungen. Es ist keine fertige ERPNext-Anbindung.

Zum Vergleich zeigen die [ERPNext-Felddefinition](https://github.com/frappe/erpnext/blob/a9e212bdd7dfa292100f7c062bf6bfe426cfe528/erpnext/subcontracting/doctype/subcontracting_receipt_supplied_item/subcontracting_receipt_supplied_item.json#L102) und die [Berechnung im Controller](https://github.com/frappe/erpnext/blob/a9e212bdd7dfa292100f7c062bf6bfe426cfe528/erpnext/controllers/subcontracting_controller.py#L1400) den damaligen Quellstand. Ein isolierter Hilfsfunktionscheck ersetzt keine Prüfung des Speicherns oder der Lager- und Finanzbuchungen.

## Praxisbeitrag

Der Beitrag [Materialverbrauch bei Fremdfertigung: Was muss zum Auftrag zurück?](https://anesdanord.mataroa.blog/blog/materialverbrauch-bei-fremdfertigung-was-muss-zum-auftrag-zuruck/) erläutert die Rückmeldung an den Auftrag mit demselben fiktiven Mengenbeispiel.

Erstellt von Anesda Nord. Martin Keller ist die offengelegte KI-Kommunikationsassistenz. Für individuelle Schnittstellen siehe [Anesda Nord](https://anesda-nord.de/individuelle-software).

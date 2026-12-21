# Chargenbewegungen mit Mengen prüfen

Kostenloses Offline-Lernbeispiel von Anesda Nord. Alle Daten sind erfunden. Eine vorhandene Node.js-24-Installation genügt; keine Paketinstallation, Datenbank oder Netzwerkverbindung.

Diese Ergänzung liegt im [vollständigen Offline-Paket v1.4.0](https://github.com/freezweb/maschinenmeldungen-lernen/releases/download/v1.4.0/Anesda-Nord-Software-Lernpaket-v1.4.0.zip) und im aktuellen [Repository-Quellpaket](https://github.com/freezweb/maschinenmeldungen-lernen/archive/refs/heads/main.zip). Sie gehört **nicht zum unveränderten festen ZIP v1.3.0**. Die ursprüngliche Browser-Lernhilfe und das separate reine Beziehungsmodell bleiben unverändert.

Im entpackten Hauptverzeichnis ausführen:

```sh
node chargenbilanz/pruefung.cjs chargenbilanz/demo.json
node chargenbilanz/pruefung.cjs chargenbilanz/demo.json DEMO-ROH-C
node --test chargenbilanz/pruefung.test.cjs
```

Das Programm liest eine lokale Datei und schreibt JSON auf die Konsole. Es ändert keine Datei, bucht keinen Bestand und steuert keine Anlage. Exitcode `0` bedeutet eine widerspruchsfreie Berechnung **unter diesen Beispielregeln**; `2` bedeutet einen Fehler ohne Teilbericht. Es gibt keine automatische Reparatur oder Rundung.

## Die erfundene Rechnung

| Bewegung | Rechnung in kg |
| --- | --- |
| Drei Wareneingänge | A: 6; B: 4; C: 2 → zusammen 12 |
| Mischen | A: 6 + B: 4 → Mischung: 10 |
| Teilen | Mischung: 10 → Teil 1: 6 + Teil 2: 4 |
| Nacharbeiten | Teil 1: 6 + C: 1 → Nacharbeit: 6,5 + ausdrücklich erfasster Ausschuss: 0,5 |
| Liefern | Nacharbeit: 6,5 → Lieferung 1; Teil 2: 4 → Lieferung 2 |
| Gesamtrechnung | 12 Eingang = 10,5 Lieferung + 0,5 Ausschuss + 1 rechnerisch unverwendet von C |

Die Gesamtrechnung erscheint in `einheiten`. `chargen_bilanz` nennt angegebene Zu- und Abgänge und deren rechnerische Differenz je Charge. Bei einer **Liefercharge** ist die Differenz die zugeordnete Liefermenge, kein Lagerrest. Die zusammengefasste Restmenge schließt solche Lieferendpunkte aus.

Mit einer zweiten Kennung im Aufruf kommt `nachverfolgung` hinzu. Ab C sind nur Nacharbeit und Lieferung 1 erreichbar. Rückwärts ab Lieferung 2 erscheinen A, B, Mischung und Teil 2, nicht C oder der Schwesterzweig. Das verwendet das vorhandene reine [Beziehungsmodell](../chargen-pruefung/README.md): Jeder angegebene Eingang kann zu jedem Ausgang desselben Vorgangs gehören. Mengenanteile einzelner Rohmaterialien in einer Lieferung werden **nicht** daraus errechnet.

## Regeln der Eingabe

- Das Dokument enthält exakt `kind: "HYPOTHETISCH"`, `chargen` und `vorgaenge`. Alle Kennungen beginnen mit `DEMO-`. Die Marker sind keine Anonymisierungsgarantie; ausschließlich erfundene Daten verwenden.
- Bis zu 200 Chargen und 200 Vorgänge, je Referenzliste bis zu 200 Einträge; Datei höchstens 128 KiB. Jede Charge hat `id`, `art` und `einheit`; Arten: `material`, `zwischenprodukt`, `fertigprodukt`, `lieferung`.
- Einheiten: `kg` oder `Stk`. **Keine Umrechnung** zwischen ihnen. Ein Vorgang muss durchgehend dieselbe Einheit verwenden; unabhängige Abläufe dürfen verschiedene Einheiten haben.
- Mengen stehen als Dezimaltext: etwa `"6"` oder `"6.5"`, mit Punkt und höchstens drei Nachkommastellen; höchstens neun Vorkommastellen. Für `Stk` nur ganze Zahlen ohne Dezimalpunkt. Positive Bewegungsmengen, nichtnegativer `ausschuss`. Keine Kommas, Exponenten oder negativen Werte. Intern werden ganzzahlige Tausendstel verwendet; `0.1 + 0.2` ist daher exakt `0.3`.
- Ein Vorgang enthält exakt `id`, `folge`, `art`, `eingang`, `ausgang`, `ausschuss`. Referenzen bestehen aus `charge` und `menge`. Belegkennung und positive ganzzahlige Folge bis 100000 sind eindeutig. Die **angegebene Folge** bestimmt die Prüfung, nicht die Anordnung in der Datei. Lücken in Folgenummern beweisen weder fehlende noch vollständige Bewegungen.
- `eingang`: keine Eingangscharge, genau ein Ausgang, kein Ausschuss. `mischen`: mindestens zwei Eingänge und ein Ausgang. `teilen`: ein Eingang und mindestens zwei Ausgänge. `nacharbeiten`: mindestens ein Eingang und ein neuer Ausgang. `verarbeiten`: mindestens ein Eingang und ein Ausgang. `liefern`: mindestens ein Eingang, genau ein Lieferendpunkt, kein Ausschuss.
- Jede deklarierte Charge entsteht in genau einem Vorgang. Auch ein weiterer Zugang derselben echten Charge müsste in diesem vereinfachten Lernmodell zunächst fachlich modelliert werden; er darf nicht stillschweigend als neuer Ursprung gelten. Wiederholte Belegkennungen machen hier das ganze Dokument ungültig, statt Mengen nochmals zu zählen.
- Außer beim Wareneingang gilt je Vorgang: Summe Eingänge = Summe Ausgänge + Ausschuss. Beim Verbrauch muss die benötigte Menge nach der angegebenen Folge bereits verfügbar sein. Keine doppelten Referenzen, unbekannten Chargen, gleichen Ein-/Ausgangschargen oder Weiterverwendung einer Liefercharge. Nacharbeit erhält eine neue Chargenkennung.

## Was ein erfolgreiches Ergebnis offen lässt

Eine passende Rechnung beweist **keinen realen Bestand und keine vollständige Rückverfolgbarkeit**. Nicht erfasste Zu-/Abgänge, falsche Mengen, Materialverträglichkeit, physische Zeiten, Lagerorte, Messunsicherheit, Qualitätsstatus, Rückläufer, Stornos, nachträgliche Korrekturen und reale Rückrufbetroffenheit werden nicht verifiziert. Für den gewählten Massenerhalt passen etwa Reaktionen mit unmodellierten Zu-/Abflüssen oder eine Umwandlung von kg in Stück nicht automatisch. Solche Regeln müssen für den tatsächlichen Betrieb gesondert festgelegt werden.

Ein ausgeglichener Ausschnitt kann unvollständig oder sachlich falsch sein. Deshalb trägt auch ein erfolgreicher Bericht `vollstaendigkeit: "nicht_bewiesen"`. Das Beispiel ist keine ERP-/MES-Anbindung, Produktionsfreigabe, Zertifizierung oder Lagerbuchung. Keine echten Betriebs- oder Zugangsdaten in öffentliche Issues stellen. [Rechte und KI-Autorschaft](../NOTICE.md) gelten unverändert.

## English walkthrough

Use the **complete v1.4.0 package or current repository source ZIP**, an existing Node.js 24 installation, and the commands above. This addition is not in the unchanged v1.3.0 release ZIP. It only reads a local fictional JSON file; it does not post inventory or contact a service.

The hand calculation is **12 kg receipts = 10.5 kg assigned to deliveries + 0.5 kg declared scrap + 1 kg arithmetically unused material C**. `einheiten` groups totals by unit. `chargen_bilanz` lists declared receipts (`angegebener_zugang`), consumption (`angegebener_abgang`) and their arithmetic difference (`rechnerische_differenz`) by batch. A delivery endpoint's difference is its assigned delivered amount, not warehouse stock. The aggregate remainder excludes delivery endpoints.

An optional batch argument adds the existing relationship trace. Material C reaches only the rework branch and delivery 1; it is not an ancestor of delivery 2. Relationships do not allocate exact raw-material amounts to individual deliveries.

Quantities are strings with a decimal point and at most three fractional digits for `kg`; `Stk` requires whole-number strings. Units are never converted or mixed within an operation. Explicit unique `folge` numbers order movements. Each batch has one declared origin; duplicated document IDs, unsupported units, overconsumption, missing declared scrap and inconsistent equations reject the whole document. Exit `0` means calculation succeeded within these teaching rules; exit `2` produces a short error and no partial report. Completeness, real stock, timestamps, quality, physical material suitability, returns/corrections and recall decisions remain unproven.

## Browseransicht

Die [lokale Browseransicht](index.html) lässt sich ohne Installation öffnen. Wählen Sie eine Charge, prüfen Sie die erfundenen Bewegungen und vergleichen Sie den absichtlich widersprüchlichen Beispielsatz. Die Seite rechnet im Browser und sendet keine Daten. Der Generator und die Browserprüfungen liegen neben der Seite.

```sh
node chargenbilanz/build.cjs --check
node --test chargenbilanz/browser.test.cjs
```

## CSV im Browser öffnen

Die [erfundene CSV-Vorlage](demo.csv) enthält dieselben Bewegungen wie demo.json. Im Browser wird sie lokal eingelesen und vollständig nach den oben genannten Regeln geprüft. Bei ungültigen Daten bleibt die bisherige Eingabe erhalten. Es findet kein Upload statt. Nur erfundene Daten verwenden.

Die Datei verwendet UTF-8, Semikolon als Trennzeichen und diese feste Kopfzeile:

`typ;id;art;einheit;folge;vorgang;richtung;charge;menge;ausschuss`

- `charge` definiert id, art und einheit.
- `vorgang` definiert id, art, folge und ausschuss.
- `bewegung` ordnet vorgang, richtung (eingang oder ausgang), charge und menge zu.
- Unbenutzte Spalten bleiben leer. Dezimalpunkt oder Dezimalkomma mit höchstens drei Nachkommastellen sind zulässig. Keine Tausendertrennzeichen. Maximal 128 KiB und 2.000 Datenzeilen. Mehrzeilige Felder sind nicht unterstützt.

Die reine Umwandlung lässt sich mit `node --test chargenbilanz/csv.test.cjs` prüfen. Der Browser prüft anschließend auch Mengen, Einheiten, Reihenfolge und Referenzen. Die CSV ist kein ERP-Importformat und erzeugt keine Buchung.

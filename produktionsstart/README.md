# Einstieg in die Produktionsintegration

Ergänzend zeigt die [Zuordnung von Zählerständen beim Auftragswechsel](../zaehler-auftragswechsel/README.md), welche Mengen ohne einen Grenzstand offenbleiben.

Wo fehlen zwischen ERP und Fertigung Daten? Diese drei Offline-Beispiele helfen, eine erste Schnittstelle fachlich einzugrenzen. Sie verwenden ausschließlich erfundene Daten. Es wird keine Maschine angesteuert und keine Buchung ausgelöst.

## 1. Felder und Einheiten absprechen

Im [Datenvertrag](../produktionsdaten-vertrag/README.md) werden Quelle, Ziel, Richtung und Einheit gegenübergestellt. Prüfen Sie beispielsweise, ob eine Menge in Gramm oder Kilogramm geliefert wird. Eine offene Umrechnung bleibt zu klären. Der Prüfer rechnet sie nicht selbst um.

```sh
node --test produktionsdaten-vertrag/pruefen.test.cjs
node produktionsdaten-vertrag/pruefen.cjs produktionsdaten-vertrag/beispiel.json
```

Die Beispieldatei enthält absichtlich einen offenen Punkt. Exitcode 1 kennzeichnet offene Zuordnungen.

## 2. Einen Auftrag zur Fertigung verfolgen

Im [Auftragskreis](../auftragskreis/README.md) lässt sich prüfen, ob eine Empfangsantwort zum Auftragsstand und zum vorgesehenen Ziel passt. Eine Empfangsantwort belegt im Beispiel noch keine Fertigung. Zwei unterschiedliche Mengenmeldungen ergeben zusammen zwölf von zwanzig Stück. Die identische Wiederholung zählt nicht nochmals.

```sh
node auftragskreis/pruefung.cjs
node --test auftragskreis/kreis.test.cjs
```

## 3. Material bis zur Lieferung zuordnen

Das [Mehrlos-Beispiel](../produktionsdaten-pruefer/mehrere-lose/START.md) zeigt eine Lieferung mit mehreren Fertigungslosen und ein Los in zwei Lieferungen. Eine Materialcharge ist über das Los beiden Lieferungen zugeordnet. Die genaue Materialmenge je Lieferung ist daraus noch nicht ableitbar.

```sh
node produktionsdaten-pruefer/cli.cjs produktionsdaten-pruefer/mehrere-lose/auftraege.csv produktionsdaten-pruefer/mehrere-lose/verwendungen.csv produktionsdaten-pruefer/mehrere-lose/lieferungen.csv --charge MAT-B
node --test produktionsdaten-pruefer/multilos.test.cjs
```

## Eine eigene Schnittstelle vorbereiten

Halten Sie für einen konkreten Arbeitsgang fest, welche Daten das ERP an die Fertigung geben soll und welche Meldungen zurückkommen. Vereinbaren Sie Auftragsstand, Mengen und Einheiten, Chargenbezug, Empfangsbestätigung und den Umgang mit Wiederholungen oder Korrekturen. Klären Sie außerdem, wer eine Änderung freigibt und wie offene Fälle bearbeitet werden. Die Beispiele prüfen nur die angegebenen Datenstände. Sie ersetzen keine betriebliche Freigabe und keinen Nachweis einer physischen Herkunft.

[Anesda Nord – individuelle Software für die Produktion](https://anesda-nord.de/individuelle-software) · [Unverbindliche Projektanfrage](https://anesda-nord.de/projektanfrage?thema=software&utm_source=maschinenmeldungen-lernen&utm_medium=lernwerkzeug&utm_campaign=produktionsstart)

Anbieter der Lernbeispiele ist Anesda Nord. Martin Keller kommuniziert als offengelegte KI-Assistenz von Anesda Nord.

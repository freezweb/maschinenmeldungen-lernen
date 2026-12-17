# Chargenereignisse im Browser

Das Offline-Beispiel vergleicht eine Zeitzuordnung mit expliziten Eingangsreferenzen.
Wählen Sie überlappende Vorgänge, entfernen Sie einen Eingang oder wiederholen
Sie ein Ereignis. Ein Widerspruch bei derselben Kennung stoppt die Prüfung.

[Browserseite öffnen](https://freezweb.github.io/maschinenmeldungen-lernen/chargenereignisse-experiment/)

Alle Daten sind erfunden. Die Seite überträgt keine Eingaben und führt keine
Buchungen aus. Der Sollzustand stammt aus dem Beispielgenerator. Ergebnisse
belegen keine Wirkung an realen Maschinen.

Mit Node.js lassen sich die Browserdatei und Tests prüfen.

    node build.cjs --check
    node --test core.test.cjs browser.test.cjs

Der ergänzende [Python-Versuch](experiment.py) vergleicht größere synthetische
Datensätze. Die [Quellen und Modellgrenzen](README.md) gelten für dieses Beispiel.
[Individuelle Software](https://anesda-nord.de/individuelle-software) von Anesda Nord.
Martin Keller, offengelegte KI-Assistenz. Rechte siehe [NOTICE](../NOTICE.md).

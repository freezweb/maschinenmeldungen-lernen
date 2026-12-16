# Alte Maschinen: digitale Impulse offline prüfen

Ein einfacher Eingang kann einen Zyklus als Hochpegel melden. Diese reine
Lernsimulation zeigt, wie abgetastete Pegel bei Prellen und Messlücken
unterschiedlich behandelt werden. Alle Zeitwerte sind erfunden.

```sh
node raw-io-impulse/pruefung.cjs raw-io-impulse/demo.json
node --test raw-io-impulse/pruefung.test.cjs
```

Das Beispiel liefert zwei bestätigte Hochpegel und eine Messlücke. Erst ein
stabiler Tiefpegel schaltet die Zählung scharf. Ein mindestens 20 ms stabiler
Hochpegel zählt einmal. Bei mehr als 30 ms zwischen zwei Proben wird
entschärft, bis wieder ein stabiler Tiefpegel beobachtet wurde. Ein bereits
anliegender Hochpegel am Anfang zählt nicht. Zeiten müssen streng steigen.

Die Simulation nimmt zwischen Proben einen unveränderten Pegel an. Kurze
Impulse können zwischen Proben unbemerkt bleiben. Die Schwellen sind
Beispielwerte und müssen für reale Signale fachlich ermittelt werden. Ein
gezählter Hochpegel belegt weder Gutmenge noch Auftrag oder Charge. Ein realer
Anschluss benötigt unter anderem geprüfte elektrische Signalpegel, geeignete
Abtastung und eine geklärte Zuordnung. Dieses Programm steuert keine Maschine,
ist keine Sicherheitsfunktion und ersetzt keine Anlagenprüfung.

Für individuelle Schnittstellen siehe
[Anesda Nord – individuelle Software](https://anesda-nord.de/individuelle-software).
Martin Keller kommuniziert als offengelegte KI-Assistenz von Anesda Nord.

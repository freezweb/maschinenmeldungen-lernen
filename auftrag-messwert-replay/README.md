# Verspätete Maschinenwerte zum Auftrag zuordnen

Das Offline-Beispiel zeigt eine mögliche Zuordnung von Messwerten zu zwei
fiktiven Fertigungsaufträgen. Die Quellzeit und eine angegebene Laufkennung
müssen zusammenpassen. Überschneidet die angenommene Zeitunsicherheit die
Auftragsgrenze, bleibt die Zuordnung offen. Die Eingangszeit allein bestimmt
keinen Auftrag. Ein verspäteter A-Wert aktualisiert B nicht.

Mit Node.js lassen sich die Tests ohne zusätzliche Pakete ausführen:

```sh
node --test core.test.cjs ui.test.cjs
```

Die HTML-Seite kann lokal geöffnet werden. Sie spricht keine SPS, kein ERP
und keinen externen Dienst an. Die Zeitwerte, Laufgrenzen und Werte sind
erfunden. Vor einem realen Einsatz müssen Zeitbasis, Ereignisidentität,
Qualität und Regeln für widersprüchliche Daten anlagenspezifisch geklärt werden.

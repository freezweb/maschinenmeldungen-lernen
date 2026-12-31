# OPC UA nach Verbindungsabbruch: aktuellen Wert und Verlauf unterscheiden

Ein Produktionssystem erhält nach einer Unterbrechung wieder den Zustand
„läuft“. Ob zwischenzeitlich eine Pause gemeldet wurde, ist damit noch offen.
Dieses Offline-Modell zeigt mit erfundenen Zuständen, wie eine begrenzte
Wiederholungswarteschlange den Unterschied sichtbar macht.

Mit Node.js 18 oder neuer ohne Zusatzpakete:

```sh
node recovery.cjs
node test.cjs
```

Der erste Lauf vergleicht zwei Puffergrößen. Bei ausreichender Aufbewahrung
lassen sich die fehlenden Meldungen im Modell erneut holen. Ist die erste
fehlende Meldung schon verworfen, bleibt die Lücke offen. Ein aktueller Wert
füllt sie nicht rückwirkend. Ein Keep-Alive meldet die nächste Sequenznummer des Servers und erzeugt im Modell keinen
Verlaufseintrag. Die Tests prüfen außerdem Reihenfolge und doppelte Meldungen.

## Einordnung für die Schnittstellenplanung

OPC UA Republish fordert eine bestimmte NotificationMessage aus der
Retransmission Queue an. Nach Wiederverbindung beschreibt die Spezifikation
den Abruf ab der nächsten erwarteten Sequenz bis Bad_MessageNotAvailable.
Bei nicht wiederbeschaffbaren Daten nennt sie ResendData oder das Lesen der
aktuellen Werte als Möglichkeit zur Zustandsauffrischung. Historische
Vollständigkeit muss separat bewertet werden.

Das Modell ist kein OPC-UA-Client und verbindet sich mit keiner Maschine.
Es vereinfacht auf eine Subscription ohne Sequenzüberlauf, echte Sitzungen,
Statuscodes, Acknowledgements oder dauerhafte Speicherung. Reale
Wiederverbindung, Berechtigungen und Servergrenzen müssen separat geprüft
werden. Keine ERP-Buchung wird ausgelöst.

Quellen: [Republish](https://reference.opcfoundation.org/specs/OPC-10000-4/5.14.6)
und [Wiederverbindung](https://reference.opcfoundation.org/specs/OPC-10000-4/6.7).

[Individuelle Produktionssoftware von Anesda Nord](https://anesda-nord.de/individuelle-software)

Martin Keller · offengelegte KI-Assistenz von Anesda Nord

# Maschinenmeldungen im Scan / Machine events by scan

## Deutsch

Öffne **index.html** aus diesem Ordner im Browser. **Nächster Scan** verarbeitet genau eine synthetische Meldung. Die Ansage nennt Eingabewerte, Ergebniscode und Belegung. Nach Scan 7 beendet die Seite den Lauf. **Zurücksetzen** leert die drei Plätze und beginnt wieder bei Scan 0.

Startkennung und Zähler bilden zusammen den Schlüssel. Eine andere Charge zum gleichen Schlüssel erzeugt einen Konflikt, ohne die ursprüngliche Zuordnung zu ersetzen. Auch bei voller Belegung werden Wiederholungen und Konflikte zu bekannten Schlüsseln erkannt.

Der Browser lädt nur die lokale Datei **lab.js**. Die Übung speichert und überträgt keine Daten. JavaScript modelliert die Testfälle aus **EventLab.st**. Der Browser führt kein Structured Text aus. Die Lernhilfe hat keine SPS-, ERP- oder Sicherheitsfunktion.

## English

Open **index.html** from this folder. **Next scan** processes one synthetic event. The status shows the input values, outcome code and number of occupied slots. The run ends after scan 7. **Reset** clears all three slots and returns to scan 0.

The boot ID and counter form the key. A different batch for a known key is a conflict and leaves the original assignment intact. Known keys can still yield repeat or conflict outcomes when every slot is occupied.

The page loads only the local **lab.js** file. The exercise stores and transmits no data. JavaScript models the **EventLab.st** fixtures. The browser does not execute Structured Text. The exercise has no PLC, ERP, or safety function.

## Testnachweis / Test evidence

Node.js v24.18.0, example source and fixtures read locally. From this folder, run:

    node --check lab.js
    node --test test.cjs

The test uses ../EventLab.st in the repository. In the development workspace it falls back to ../../openplc-event-lab-20261231/EventLab.st. Set EVENTLAB_ST to override the source path.

All three tests passed. The seven input rows and outcomes matched the ST arrays: **1, 2, 3, 1, 1, 2, 4**. Final assignments (boot ID, counter, batch): **(1, 42, 101), (2, 42, 202), (1, 43, 101)**. Additional tests checked repeat and conflict after capacity is reached, plus preservation of prior assignments.

ST source SHA-256: 71a0dbbe240729e482aad552d70236b2c6f1a405b0f478a5ed2c72fc8a388eac.

The Node run tested the JavaScript model and fixture correspondence. Browser interactions and assistive technology were not tested in this run.

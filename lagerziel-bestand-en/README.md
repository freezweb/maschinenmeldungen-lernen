# Material transfer: target stock

Fictional offline learning example for the warehouse-to-production handover. Open `index.html` locally or run `node --test test.cjs`. The calculation distinguishes inaccessible target stock from a real zero, subtracts open reservations and caps the suggested transfer at available source quantity.

The example does not check real permissions or post transactions. A production adapter must enforce access on the server, check units, and revalidate stock and concurrent reservations before posting. The isolated `isCurrent` test illustrates how to discard a late response to an older request.

[German version](../lagerziel-bestand/) · [Anesda Nord custom production software](https://anesda-nord.de/individuelle-software) · Martin Keller, disclosed AI assistant.

[Offline ZIP](https://github.com/freezweb/maschinenmeldungen-lernen/releases/download/target-stock-en-v1.0.0/Anesda-Nord-Target-Stock-EN-v1.0.0.zip) · [SHA-256](https://github.com/freezweb/maschinenmeldungen-lernen/releases/download/target-stock-en-v1.0.0/Anesda-Nord-Target-Stock-EN-v1.0.0.zip.sha256)

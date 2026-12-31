# Production data and batch traceability for small manufacturers

**Target stock and material transfers**

[Try the target-stock exercise in English](https://freezweb.github.io/maschinenmeldungen-lernen/lagerziel-bestand-en/) with fictional stock and reservation data. It compares supplied quantities locally and does not post inventory or connect to an ERP. [Offline ZIP](https://github.com/freezweb/maschinenmeldungen-lernen/releases/download/target-stock-en-v1.0.0/Anesda-Nord-Target-Stock-EN-v1.0.0.zip) · [SHA-256](https://github.com/freezweb/maschinenmeldungen-lernen/releases/download/target-stock-en-v1.0.0/Anesda-Nord-Target-Stock-EN-v1.0.0.zip.sha256). [Discuss a stock and production handoff](https://anesda-nord.de/projektanfrage?lang=en&thema=software&beispiel=beide&utm_source=maschinenmeldungen-lernen&utm_medium=lernwerkzeug&utm_campaign=produktionssoftware&utm_content=readme-start-en).

**Practical CSV exercise**

[Check batch genealogy from CSV](https://freezweb.github.io/maschinenmeldungen-lernen/batch-genealogy-csv-en/) uses fictional material, order and shipment records. It checks only supplied links and quantities locally in the browser. It does not connect to production systems or establish traceability completeness.

Anesda Nord develops custom production software for manufacturers with older machines and separate systems. These exercises use fictional data to check information at the handover points.

| Your workflow | Learning example |
| --- | --- |
| Machine events to ERP | [Review events before handover](maschinenereignis-uebergabe/README.en.md) |
| Orders to production | [Compare orders and receipts](fertigungsauftrag-uebergabe/README.en.md) |
| Material to shipment | [Trace batch relationships](produktion-bis-lieferung/README.en.md) |
| Quality inspection to batch | [Try the offline quality matching exercise](https://anesda-nord.de/downloads/anesda-nord-erpnext-quality-trace-en.html) · [Read the ERPNext walkthrough](https://anesdanord.mataroa.blog/blog/which-quality-inspection-belongs-to-which-batch-in-erpnext/) |
| OPC UA measurement points | [Check a batch of monitored items](opcua-batch-monitoring/README.en.md) · [Browser exercise](https://freezweb.github.io/maschinenmeldungen-lernen/opcua-batch-browser/#english) |
| OPC UA result consistency | [Offline result handshake](opcua-result-handshake/README.en.md) |
| OPC UA queue capacity | [Offline queue exercise (German interface)](opcua-queue-lab/README.md) · [Offline ZIP](https://github.com/freezweb/maschinenmeldungen-lernen/releases/tag/opcua-queue-lab-v1.0.0) |

[Produktionsbuddy](https://anesda-nord.de/produktionsbuddy) · [Production software and interfaces](https://anesda-nord.de/en/production-software) · [Describe your workflow](https://anesda-nord.de/projektanfrage?lang=en&thema=software&utm_source=maschinenmeldungen-lernen&utm_medium=lernwerkzeug&utm_campaign=produktionssoftware&utm_content=readme-start-en)

[Compare machine timestamps](maschinenzeit-abgleich/index.en.html) - offline exercise with bounded clock offsets.



[Compare machine and ERP quantities](https://freezweb.github.io/maschinenmeldungen-lernen/gutmengen-abgleich/en.html) - local JSON and CSV examples, discrepancy reports and multi-operation balances.

[Check device availability and data freshness with OpenTelemetry](otlp-device-freshness/README.en.md)

[Modbus trend window](https://freezweb.github.io/maschinenmeldungen-lernen/modbus-trend-window/) — fictional readings, timing validation and CSV/metadata export.

[Interactive machine-event AI readiness example](https://freezweb.github.io/maschinenmeldungen-lernen/industrial-ai-data-readiness/en/)

**Anesda Nord** develops custom software and interfaces for production.
These free learning examples use fictional data to explore information flows
between older machines, ERP and inventory systems.

For a company-hosted version, open the [Production software project check](https://anesda-nord.de/downloads/production-software-project-check.html?utm_source=maschinenmeldungen-projektcheck-en&utm_medium=lernwerkzeug&utm_campaign=produktionssoftware-briefing). It creates an editable brief locally and can transfer it to the English enquiry form when you choose.

[Production software guide](https://freezweb.github.io/maschinenmeldungen-lernen/production-software-guide-en/) — choose a machine, order, lot or event handover.

[Explore the production software service](https://anesda-nord.de/en/production-software) for machine data, work orders, batch traceability and system connections.

[Download offline learning package v1.23.0](https://github.com/freezweb/maschinenmeldungen-lernen/releases/download/v1.23.0/Anesda-Nord-Software-Lernpaket-v1.23.0.zip) – extract the ZIP and open START-HERE.txt.

[Test overlapping Node-RED MQTT inputs](node-red-mqtt-overlap/README.en.md)

[Check Modbus register CSV locally in your browser](https://anesda-nord.de/downloads/anesda-nord-modbus-register-precheck-en.html)

[Check measurement freshness during partial Modbus polls](modbus-cache-frische/README.en.md)

[Validate Modbus RTU read responses offline](modbus-rtu-antwortpruefung/README.en.md)

## Start with a task

| Task | Example |
| --- | --- |
| Review machine events | [Check events before ERP handover](maschinenereignis-uebergabe/README.en.md) |
| Practise the receipt decision in a browser | [Five fictional ERP cases](https://freezweb.github.io/maschinenmeldungen-lernen/erp-ack-check/) |
| Decide whether to resend after a timeout | [Missing ERP acknowledgement](maschinenereignis-uebergabe/ERP-acknowledgement.en.md) |
| Review order revisions | [English guide to the local Node.js example](revisions-pruefung/README.en.md) |
| Review order handover | [Check order handover and receipts](fertigungsauftrag-uebergabe/README.en.md) |
| Trace material to shipment | [Review batch relationships](produktion-bis-lieferung/README.en.md) |
| Review subcontracting | [Distinguish documented and possible batch paths](fremdfertigung-zuordnung/README.en.md) |

[Open the browser examples](https://freezweb.github.io/maschinenmeldungen-lernen/)
or browse the [complete learning guide](LEARNING-GUIDE.en.md). Examples do not
control machines or post transactions.

## Describe a production software gap

Use the [English project-start worksheet](https://freezweb.github.io/maschinenmeldungen-lernen/produktionssoftware-projektstart/index.en.html) to prepare a local, editable brief covering data from production, instructions to production and batch traceability. The worksheet does not send its inputs.



Choose a starting point for an editable English enquiry. Nothing is sent until you submit the form.

- [Older machines](https://anesda-nord.de/projektanfrage?lang=en&thema=software&beispiel=altmaschine&utm_source=maschinenmeldungen-lernen&utm_medium=lernwerkzeug&utm_campaign=produktionssoftware&utm_content=readme-start-en)
- [Production orders](https://anesda-nord.de/projektanfrage?lang=en&thema=software&beispiel=produktion&utm_source=maschinenmeldungen-lernen&utm_medium=lernwerkzeug&utm_campaign=produktionssoftware&utm_content=readme-start-en)
- [Batch traceability](https://anesda-nord.de/projektanfrage?lang=en&thema=software&beispiel=charge&utm_source=maschinenmeldungen-lernen&utm_medium=lernwerkzeug&utm_campaign=produktionssoftware&utm_content=readme-start-en)
- [Separate systems](https://anesda-nord.de/projektanfrage?lang=en&thema=software&beispiel=systeme&utm_source=maschinenmeldungen-lernen&utm_medium=lernwerkzeug&utm_campaign=produktionssoftware&utm_content=readme-start-en)

For a real workflow, [describe your software project without obligation](https://anesda-nord.de/projektanfrage?lang=en&thema=software&utm_source=maschinenmeldungen-lernen&utm_medium=lernwerkzeug&utm_campaign=produktionssoftware&utm_content=readme-start-en).
Please omit passwords and confidential business data.
For general technical questions, use the [public discussion](https://github.com/freezweb/maschinenmeldungen-lernen/discussions/3). English questions are welcome. Share only fictional examples.

[Deutsch](README.md) · [Rights and provenance](NOTICE.md)

[Review partial production and pending quantities in ERPNext](vorgangsmengen/ERPNext-partial-production.en.md)


## Offline Modbus RTU read-response validation (German)

[Offline Modbus RTU read-response validation (German)](modbus-rtu-antwortpruefung/README.md)

[Review OPC UA value shapes offline](opcua-value-shape/README.md#english) · empty arrays, source time and quality.

[Review partial returns against declared lot allocations](teilrueckgabe-pruefung/README.md#english) · offline example.


## Review partial write responses

[Offline learning tool](schreibstatus-pruefung/) and [guide](schreibstatus-pruefung/README.md#english). Fictional responses, no machine connection.


## Pieces and weight per lot

[Local German-language learning tool](chargenumrechnung/) checks lot-specific factors using fictional data. No machine connection.


[Check pieces and weight per lot](chargenumrechnung/en.html) — fictional, local exercise.

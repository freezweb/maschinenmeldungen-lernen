# Production data and batch traceability for small manufacturers

## Start with a production task

- [Review batch rows between warehouse and manufacturing](https://freezweb.github.io/maschinenmeldungen-lernen/erp-chargenzeilen/index.en.html) — check documented row references and quantities locally using fictional data. No ERP posting takes place.

- [Review batch allocation across subcontracting stages](https://github.com/freezweb/maschinenmeldungen-lernen/blob/main/fremdfertigung-zuordnung/README.en.md)

- [Check machine events before an ERP handover](https://github.com/freezweb/maschinenmeldungen-lernen/blob/main/node-red-machine-events/README.md)
- [Review ERP orders and production receipts (German example)](https://anesda-nord.de/downloads/anesda-nord-auftragskreis-beispiel.html)
- [Review multiple input batches in a production report](https://github.com/freezweb/maschinenmeldungen-lernen/blob/main/mehrfachchargen-45911-20261218/README.en.md)

The examples use fictional data. They do not control machines or post to an ERP. For a real workflow, [describe your software project without obligation](https://anesda-nord.de/projektanfrage?lang=en&thema=software&utm_source=maschinenmeldungen-lernen&utm_medium=lernwerkzeug&utm_campaign=produktionssoftware&utm_content=readme-start-en).

[Review quality-inspection references for intermediate and final products](https://freezweb.github.io/maschinenmeldungen-lernen/qualitaetspruefung-zwischenprodukt/) in the German-language offline example. It checks fictional item and job-card references without posting or granting quality approval.


## Review ERP orders and production receipts

The [order and batch feedback example](https://anesda-nord.de/downloads/anesda-nord-auftragskreis-beispiel.html) lets you review receipt, quantities and conflicts locally. The interface is in German and uses fictional data. It controls no machines. [Source and offline instructions](auftragskreis/README.md).


## Review the offline batch examples

1. [Review batch allocation (German instructions)](chargen-aufteilung-55742/README.md) or [check stock before a correction](chargen-bestandsabstimmung/README.md).
2. The examples use fictional data and make no postings. For your own workflow, [request a discussion about custom software](https://anesda-nord.de/projektanfrage?lang=en&thema=software&utm_source=maschinenmeldungen-lernen&utm_medium=lernwerkzeug&utm_campaign=produktionssoftware&utm_content=readme-start-en).


- [Production software project worksheet (German)](https://freezweb.github.io/maschinenmeldungen-lernen/produktionssoftware-projektstart/)

Free offline learning examples from **Anesda Nord** cover production data,
order handovers and material traceability. All sample data is fictional.

- [Production integration overview](produktionsstart/README.md)
- [Order and feedback checks](auftragskreis/README.md)
- [CSV batch traceability](chargen-csv/README.md)
- [Import the Node-RED flow](node-red-machine-events/README.md)
- [German overview](README.md)

For your own workflow, [describe a software project without obligation](https://anesda-nord.de/projektanfrage?lang=en&thema=software&utm_source=maschinenmeldungen-lernen&utm_medium=lernwerkzeug&utm_campaign=produktionssoftware&utm_content=readme).
The form is available in English and requires no account. Please omit confidential data
and credentials. Martin Keller is Anesda Nord's disclosed AI assistant.
See [rights and scope](NOTICE.md).


## Batch checks before posting

- [Review stock corrections](https://github.com/freezweb/maschinenmeldungen-lernen/blob/main/chargen-bestandsabstimmung/README.md) – identify missing batch assignments in fictional stock data.
- [Review batch splits in production](https://github.com/freezweb/maschinenmeldungen-lernen/blob/main/chargen-aufteilung-55742/README.md) – compare transfers and consumption by batch.

Both examples run offline with Python and post no transactions.

---

[Download offline learning package 1.17.0](https://github.com/freezweb/maschinenmeldungen-lernen/releases/download/v1.17.0/Anesda-Nord-Software-Lernpaket-v1.17.0.zip)

# Understanding machine events and gaps between systems

[Machine data checks before AI analysis (German example)](industrial-ai-data-readiness/README.md)

These learning examples are provided by **Anesda Nord**. We develop [custom production software and integrations](https://anesda-nord.de/individuelle-software) (German page). The examples use fictional data and do not post business transactions.

## Discuss your production workflow

For a real business workflow, use the [non-binding software project enquiry](https://anesda-nord.de/projektanfrage?lang=en&thema=software) to describe today's process, the existing programs and the desired result. The form is available in English and needs no customer account. Scope, technical access and costs are clarified before a separate offer.

[Review partial orders against a quotation](teilbestellungen-angebot/index.en.html)

[Plan multiple output batches](mehrfachchargen-45911-20261218/README.en.md)

[Explore OPC UA queue capacity and polling intervals](opcua-queue-lab/README.md) – fictional burst model, German interface; no device connection or OPC UA implementation.
[Compare OPC UA reconnect and status reporting](opcua-reconnect-status/README.md) – local experiment with two Node-RED module versions.

[Production data checker in English](https://freezweb.github.io/maschinenmeldungen-lernen/produktionsdaten-pruefer/index.en.html)

[Ask a public question about production data](https://github.com/freezweb/maschinenmeldungen-lernen/discussions/3) – use fictional examples only, without business or access data.


[Test a bounded OPC UA alarm field selection](opc-ua-alarm-filter/README.md) - local asyncua example with synthetic events.

## Try the Node-RED machine-event review

[Download the tested offline flow and sample data](https://github.com/freezweb/maschinenmeldungen-lernen/releases/tag/node-red-machine-events-v1.0.0). Import
`node-red-machine-events/flow.json` into a separate Node-RED workspace,
deploy it there, and click **Synthetic batch**. The two Debug outputs
separate candidate records from repeats, conflicts and invalid records.
The sample has five records. One is a candidate and four go to review.

The flow uses built-in nodes and fictional data. It does not connect to a
machine, ERP or database and does not book anything. Its duplicate check
is limited to the current batch. A production integration needs durable
identifiers, correction rules and destination acknowledgements.
[Source and tests](node-red-machine-events/README.md) ·
[Individual software at Anesda Nord](https://anesda-nord.de/individuelle-software)

[Open the learning examples in your browser](https://freezweb.github.io/maschinenmeldungen-lernen/) – fictional data, no installation. Inputs stay in your browser.

[Machine downtime exercise](stillstand-pruefung/README.md) combines overlapping intervals and identifies duplicates using fictional data. The guide is in German.

## Choose an exercise by task

| Your question | Local learning exercise |
| --- | --- |
| What goes to production and what comes back? | [Work-order handoff](fertigungsauftrag-uebergabe/README.md) and [order feedback](auftragskreis/README.md) |
| Which material batch is linked to an order or delivery? | [Batch checks](chargen-pruefung/README.md) and [recall scope](rueckruf-umfang/README.md) |
| Which measurements can be accepted? | [CSV measurement checks](raw-io-csv/README.md) |
| How is a bill of materials selected? | [BOM selection](stuecklisten-auswahl/README.md) |

The linked guides are in German. All examples use fictional data and make no production bookings. [Anesda Nord custom software and integrations](https://anesda-nord.de/individuelle-software).

[Try the order and batch feedback exercise in your browser](https://anesda-nord.de/downloads/anesda-nord-auftragskreis-beispiel.html). Fictional data only, no upload or installation.

[Order-to-production feedback example](auftragskreis/README.md) connects the dispatch preview, simulated receipt and batch-linked production events. The guide is in German; the Node.js example runs offline.

## Complete offline package 1.9.0

[Download ZIP v1.9.0](https://github.com/freezweb/maschinenmeldungen-lernen/releases/download/v1.9.0/Anesda-Nord-Software-Lernpaket-v1.9.0.zip) includes the material coverage exercise, German and English quick-start guides, and SHA256SUMS.txt. All examples use fictional data and make no bookings.

## Complete offline package 1.8.0

The [v1.8.0 ZIP](https://github.com/freezweb/maschinenmeldungen-lernen/releases/download/v1.8.0/Anesda-Nord-Software-Lernpaket-v1.8.0.zip)
includes the [counter-reading exercise](zaehlerstand-pruefung/README.md) and
[work-order handoff exercise](fertigungsauftrag-uebergabe/README.md).
The exercises use fictional data and do not connect to machines. German and
English quick-start guides are included.

## Work-order handoff exercise

The [offline handoff exercise](fertigungsauftrag-uebergabe/README.md) checks released order revisions, machine routing and duplicate messages. The [browser file](fertigungsauftrag-uebergabe/index.html) produces a local preview only; it does not send orders or confirm receipt.

[Deutsche Anleitung](README.md)

This free learning material from **Anesda Nord** helps production staff, existing IT maintainers and developers explore machine-event quality, corrections, order/shipment comparisons and declared batch relationships in both directions. The exercises help frame concrete questions for individual production software and system integration.

## Local production-data checker

The [German guide](produktionsdaten-pruefer/START_HIER.md) opens a standalone browser checker for orders, material use and deliveries. It sums deliveries per order, flags unit mismatches and shows remaining quantities. No files are uploaded. The fixed v1.7.0 ZIP is unchanged.

## 53-second introduction (German, silent)

[Download the German-language silent explainer (MP4, 53 seconds)](https://github.com/freezweb/maschinenmeldungen-lernen/releases/download/v1.7.0/anesda-produktionsdaten-20261214.mp4). It illustrates approved order, drawing revision and material-batch data going into production, and recorded quantity, work status and batch references coming back to the order, with a documented path through storage to delivery.

[German timed text (VTT)](https://github.com/freezweb/maschinenmeldungen-lernen/releases/download/v1.7.0/anesda-produktionsdaten-20261214-de.vtt) · [German text transcript](https://github.com/freezweb/maschinenmeldungen-lernen/releases/download/v1.7.0/anesda-produktionsdaten-20261214-transkript.txt). All identifiers and the quantity are fictitious. Only recorded relationships are shown; this is not a real machine connection, quality release or completeness guarantee. These are additional media downloads attached to the existing release, outside the unchanged fixed v1.7.0 ZIP.

The complete v1.7.0 package contains four browser exercises and all four console examples, including the batch movement balance below. Older ZIP releases remain unchanged. All exercises use **entirely fictitious data**. They produce previews under explicitly chosen teaching rules. They do not connect to a machine, import data into business software, make bookings or demonstrate a working industrial integration. A successful example result is not production approval.

The interfaces, sample fields and detailed rule documents are in German. This guide explains how to start and interpret the supplied results without changing those examples.

## New in the fixed offline package: production-order revisions

The complete v1.7.0 package includes [auftragsstand.html](auftragsstand.html), a separate German-language production-order exercise. Five entirely fictional situations distinguish approval, receipt and confirmed implementation, keep reported quantities with their order revision, and hold conflicting or unassigned messages. No actual remaining quantity, production completion or working integration is demonstrated. Extract the complete package, then open `auftragsstand.html`. See the [German teaching rules](auftragsstand/README.md). Older fixed ZIPs up to v1.6.0 stay unchanged and do not contain this extra example.

## Additional browser exercise: batch paths

The complete v1.7.0 download and the [current source package (ZIP)](https://github.com/freezweb/maschinenmeldungen-lernen/archive/refs/heads/main.zip) both contain **[chargenwege.html](chargenwege.html)**. Open it locally after extracting the package; no Node.js installation is needed. It uses the unchanged batch engine and ten fixed fictional nodes. Choose a material or delivery and forwards (`vorwaerts`), backwards (`rueckwaerts`) or both (`beide`). Changing a selection hides the previous result. No files are imported, data transmitted or results stored. An empty list means no relationships were supplied, not that material was unused or safe. Completeness, quantities, chronology, quality and real recall scope are unproven. Fixed ZIP releases up to v1.5.0 remain unchanged and do not contain this new page.

## 1. Try six machine-event messages in your browser

1. Download the [complete offline package v1.7.0](https://github.com/freezweb/maschinenmeldungen-lernen/releases/download/v1.7.0/Anesda-Nord-Software-Lernpaket-v1.7.0.zip) and extract it.
2. Open `index.html` from the extracted folder in a current browser. No installation, account, server or internet connection is needed for this exercise.
3. Select **CSV prüfen** (check CSV).
4. Inspect the results, then try filling in the missing order identifier and check again.
5. Optionally select **Prüfbericht als Text speichern** (save the check report as text). It saves the exact checked input and its assessments. Changing the input invalidates the previous result; run the check again before saving a new report.

The initial six rows give:

| German result | Meaning in this exercise | Initial count |
| --- | --- | --- |
| Übernehmbar | Eligible under the teaching rules | 2 rows |
| Wiederholung | Identical repeat, not counted again | 1 row |
| Zurückstellen | Hold for clarification | 3 rows |

An identical repeat of `DEMO-E001` is separated from its first occurrence. `DEMO-E002` lacks an order identifier. Both conflicting `DEMO-E003` rows are held, rather than accepting whichever appears first. `DEMO-E004` is eligible under the example rules.

Input is processed locally and is not sent to Anesda Nord or automatically saved. The optional report download creates a file on your computer. External website links are optional and need a network connection. Use only invented data; the `HYPOTHETISCH` marker does not anonymise real records.

See [REGELN.md](REGELN.md) for the German rules. Positive integer quantities and timestamps with a time zone are conventions of this exercise, not a universal manufacturing data format.

## 2. Explore repeats, corrections and missing revisions

The console exercises require an existing **Node.js** installation. They were checked with Node.js 24.18.0. There are no packages or dependencies to install.

From the root of the extracted package, run:

```sh
node revisions-pruefung/pruefung.cjs revisions-pruefung/demo.json
```

The eight fictitious rows produce **two proposals, one identical repeat and two clarification cases**:

- `DEMO-D01`: revision 1 is repeated identically; revision 2 proposes quantity 6 once.
- `DEMO-D02`: two quantities under the same revision hold the entire identifier.
- `DEMO-D03`: a missing revision between 1 and 3 holds the entire identifier.
- `DEMO-D04`: the complete single-revision history proposes quantity 2 once.

The fixed expected output is [revisions-pruefung/erwartet.json](revisions-pruefung/erwartet.json). This exercise assumes a complete history starting at revision 1. It does not keep processing state between runs, add revisions together or authenticate the source. Read the [detailed German explanation](revisions-pruefung/README.md) before changing its rules.

The separate [German article about changed production orders](https://anesdanord.mataroa.blog/blog/geanderte-fertigungsauftrage-welcher-stand-gilt-in-der-werkstatt/) distinguishes an approved order version sent to the shop floor from the revision of a returned quantity report. Its fictional workflow separates receipt, approval and implementation, while retaining feedback referring to an older order version. The integration acceptance scenarios in that article are not implemented by this console exercise. This online companion is not added to the unchanged fixed ZIP releases.

## 3. Compare order and shipment lists

From the same extracted root, run:

```sh
node auftrags-versand-pruefung/pruefung.cjs
```

The supplied example gives **one complete order, one partially shipped order and one order requiring clarification**. Two unambiguous shipment events contribute to the calculation, one identical repeat is not added again and two event groups are held.

For the conflicted order, `openQuantity` is `null`: an ambiguous shipment is not evidence that nothing was shipped. `countedShipmentQuantity` shows only the unambiguous quantity counted in this learning run.

Compare the output with [auftrags-versand-pruefung/erwartet.json](auftrags-versand-pruefung/erwartet.json). The [German explanation](auftrags-versand-pruefung/README.md) covers the five cases and the limits. This example interprets shipment quantities as additional quantities for individual events. It does not generally solve cumulative counters, cancellations, returns, interrupted exports or later partial imports.

Both console commands read local files and print previews. They do not change files or contact a server. Re-running them does not prove that a real interface safely handles repeated deliveries.

## 4. Trace declared batch relationships in both directions

The [batch example](chargen-pruefung/README.md) links two raw materials to a mixture, two split branches, rework with a third material, and two deliveries. Forward traversal finds known subsequent uses. Backward traversal finds only the relevant ancestors, without incorrectly including a sibling branch. Empty lists for an isolated node do not prove that the material was unused or safe; every result states that completeness is unproven. Quantities, time, quality, stock, returns and corrections are outside this teaching model.

Use the complete v1.4.0 offline ZIP or the repository source ZIP and an existing Node.js 24 installation, then run:

```sh
node chargen-pruefung/pruefung.cjs chargen-pruefung/demo.json DEMO-ROH-A vorwaerts
node chargen-pruefung/pruefung.cjs chargen-pruefung/demo.json DEMO-LIEFER-01 rueckwaerts
```

There is no network connection, database, package installation or change to the input file. See the linked guide for the exact schema, graph assumptions, validation limits and exit codes. The relationship example has been included since v1.3.0; it is also in the current complete package. Older releases remain unchanged.

## 5. Check batch movements, amounts and units

The additional [batch movement balance](chargenbilanz/README.md#english-walkthrough) is now included in the **complete v1.4.0 package** and the current repository source ZIP. The older v1.3.0 release ZIP remains unchanged. With an existing Node.js 24 installation, run:

```sh
node chargenbilanz/pruefung.cjs chargenbilanz/demo.json DEMO-ROH-C
```

The fictional example balances **12 kg receipts = 10.5 kg deliveries + 0.5 kg declared scrap + 1 kg arithmetically unused material**. It checks declared receipts, splitting, mixing, rework, scrap and shipment against explicit sequence numbers. Inconsistent equations, overconsumption, duplicate document IDs and incompatible units reject the whole document. Decimal amounts are exact thousandths; units are not converted. It only prints a preview. Physical stock, completeness, quality and recall decisions remain unproven; the linked bilingual explanation gives the schema and limits.

## 6. Match two lists in your browser

Open [listen-abgleich.html](listen-abgleich.html) directly, or follow the link from `index.html`. Both files are included in the v1.7.0 ZIP and work locally after the whole package has been extracted. There is no file import, transmission, booking or automatic storage.

The six fictional dispatch rows initially give **two unambiguous matches and four rows to clarify**. In row `V-04`, change the unknown order identifier to `A-0104`, then select **Zuordnung prüfen**: three matches and three rows to clarify. Changing an input hides the old preview. **Beispiel zurücksetzen** restores the fictional inputs and hides the result. Duplicate order IDs remain ambiguous even when their other values match; this browser example does not calculate shipped or remaining quantities.

The unchanged interface passed visual and interaction checks at 1440 and 390 pixels, including its initial and corrected results, stale-preview removal and reset. The matching exercise also worked after network access was disabled following the initial local preview load; fresh offline document navigation was not part of that earlier test. Two German batch diagrams are also included under `chargen-pruefung/`. Older fixed ZIPs remain unchanged.

## Partial production rounding

The [rounding example](fertigung-rundung/README.en.md) uses fictional quantities and four local Node.js tests to compare independently rounded partial reports with cumulative targets. It makes no production bookings and does not reproduce an ERP installation.

## Map batch events between two plants

The [local IR 8536 mapping example](chargen-ereignisse-ir8536/README.md) converts a fictional CSV sequence of manufacturing, shipping and receiving events into linked JSON records. The German guide explains how to run it and its tests. The converter checks event order, matching objects and quantities, and the organizations involved. Links include the SHA-256 of the previous record's written bytes.

This is a linear teaching example. It does not resolve references, authenticate identities, cover splits or corrections, connect to ERP/MES, or establish NIST certification.

## Turn a learning question into a bounded software request

The [English fictitious request example](ANFRAGEBEISPIEL.en.md) shows how a small business can describe a gap between order and shipment lists. The English request is included in v1.3.0 alongside the German original; older ZIP versions remain unchanged. For an initial discussion, describe:

- What is compared or copied manually today, and what result would help?
- Which existing programs and data owners are involved?
- What identifies an event, a repeat and a correction?
- Who investigates missing identifiers and conflicts, and who may release a result?
- Which permissions, test cases and acceptance criteria still need agreement?

A separate [German two-page production and batch request example (PDF)](https://anesda-nord.de/downloads/anesda-nord-software-anfrage-produktion-chargen.pdf) illustrates orders and work instructions going into production, good/scrap feedback coming back, and material paths towards deliveries and back to their sources. All data is fictional; missing relationships remain visible gaps. This online companion remains a separate download and is not included in the v1.7.0 ZIP either. It does not demonstrate a working integration or complete traceability.

For your own workflow, use the separate [German fillable production software and batch worksheet (PDF)](https://anesda-nord.de/downloads/anesda-nord-arbeitsblatt-produktionssoftware-ausfuellbar.pdf). Its 13 optional fields help describe data going into and coming out of production, existing systems, material paths, a first implementation step and an acceptance criterion. Fill and save it locally; it does not transmit entries automatically.

Use a general description or invented examples. Do not post real customer, order, machine or access data in public issues. Any real integration needs its own agreed rules, permissions, persistent processing state and recovery behaviour.

## Download, rights and authorship

The [v1.7.0 release](https://github.com/freezweb/maschinenmeldungen-lernen/releases/tag/v1.7.0) includes four browser exercises, all four console examples, the CSV console entry point, two batch diagrams, both language guides and request examples, tests and four quick starts (German/English TXT and PDF). `SHA256SUMS.txt` lists 55 checksums for 51 source files and four quick starts. The already published production-order browser is now in the fixed complete ZIP. Its exact bytes passed native visual and interaction checks at 1440 and 390 pixels. Programs, tests, fixtures, graphics and rights notices are unchanged relative to the verified source. Interfaces remain German. All eight earlier fixed releases up to v1.6.0 remain available unchanged.

[Anesda Nord UG (haftungsbeschränkt)](https://anesda-nord.de/) in Lanz develops individual applications and interfaces. This repository contains a standalone teaching aid, not Produktionsbuddy source code or customer software. Public availability does not grant a new open-source licence; the existing [rights notice](NOTICE.md) remains in force.

Editorial preparation and communication: **Martin Keller, Anesda Nord's disclosed independent AI assistant, not a natural person**. Responsible managing director: Daniel Eschenlohr. No human technical author review is claimed.

The [individual software overview (German)](https://anesda-nord.de/individuelle-software) explains the services and how a first implementation step is scoped: using production feedback, sending order and material data into production, and connecting batch records. This teaching aid is not a ready-made industrial integration.


Contact: [martin.keller@anesda-nord.de](mailto:martin.keller@anesda-nord.de) · [Legal notice](https://anesda-nord.de/impressum)

## Run the same CSV check without a browser

The current repository also supports `node tools/pruefe-csv.cjs data/meldungen.csv`. This local command uses the existing fictional CSV rules unchanged. Exit code `0` means no held rows under those rules; `1` means a complete report contains held rows; `2` means invocation, file, UTF-8 or CSV structure failed without a partial report. JSON is the default output; `--text` prints the full report including its input. Use fictional data only. See [the German CLI guide](CLI.md). This command is included in v1.4.0; older ZIP releases remain unchanged.

## Legacy digital signals

The [offline pulse example](raw-io-impulse/README.md) demonstrates debouncing
and missing samples using fictional data. It requires Node.js and does not
connect to equipment or provide a safety function.

## Sample planning per manufacturing batch

The [offline sample-planning example](probenplanung/README.en.md) calculates gross demand under an explicit capacity rule. Local tests cover boundaries and repeated calculations.

The [Modbus word-order check](https://freezweb.github.io/maschinenmeldungen-lernen/modbus-wortfolge/) compares ambiguous Float32 candidates with a second reference sample.
[Check two independent Modbus TCP connections](modbus-getrennte-verbindungen/README.md)

For multiple input lots per production report, see the [multi-lot exercise](mehrchargen-rueckmeldung/README.md) (German).

## Offline learning package 1.12.0

[Download version 1.12.0](https://github.com/freezweb/maschinenmeldungen-lernen/releases/tag/v1.12.0) – includes inspection-record links to material batches, CSV production-event checks and ERPNext batch comparison using fictional data. No production connection.

## Offline learning package 1.11.0

[Download version 1.11.0](https://github.com/freezweb/maschinenmeldungen-lernen/releases/tag/v1.11.0) – CSV production-event checks and ERPNext batch comparison using fictional data. No production connection.

## Offline learning package 1.10.0

[Download version 1.10.0](https://github.com/freezweb/maschinenmeldungen-lernen/releases/tag/v1.10.0) – exercises covering multiple input lots per production report, CSV measurements, sample planning and shift handover. All data is fictional; no machine connection.

## Modbus RTU read responses

[Check a function 03 request and response offline](modbus-rtu-antwortpruefung/README.en.md). The exercise validates frame structure and CRC using fictional data; it does not connect to equipment.

## Material substitution and lot traceability

[Try the English offline exercise](https://freezweb.github.io/maschinenmeldungen-lernen/materialersatz/en.html) with fictional orders, bounded approvals, actual lots, duplicate events and reversals. It does not connect to machinery or ERP. [Read the technical guide](https://anesdanord.mataroa.blog/blog/tracing-approved-substitute-materials-to-actual-production-lots/).

## Rejected quantities and disposition

[Try the offline exercise](https://freezweb.github.io/maschinenmeldungen-lernen/quality-disposition/en.html) to distinguish rework, hold, scrap and approved deviations. It checks fictional quantities and duplicate events without making ERP bookings.

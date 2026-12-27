# Batch allocation across subcontracting stages

## Edit a fictional example locally

The browser now includes a JSON editor for `DEMO-` identifiers. Apply the
edited example to validate it before tracing a lot. Invalid or pending edits
disable the path export. The editor sends and stores no data; reloading the
page restores the example. Existing limitations still apply.

This offline exercise from Anesda Nord distinguishes a documented batch
relationship from a possible one. All identifiers and quantities are fictional.
The [browser exercise](https://freezweb.github.io/maschinenmeldungen-lernen/fremdfertigung-zuordnung/)
uses editable fictional example data and makes no production bookings.

## Try the example

From the repository root, with Node.js 24:

```sh
node fremdfertigung-zuordnung/cli.cjs fremdfertigung-zuordnung/demo.json DEMO-HART-B rueckwaerts DEMO-ROH-A
node fremdfertigung-zuordnung/cli.cjs fremdfertigung-zuordnung/demo.json DEMO-HART-A rueckwaerts DEMO-ROH-A
node --test fremdfertigung-zuordnung/*.test.cjs
```

The first query reports a possible path. The hardening step consumes 10 kg
of an intermediate lot, with only 4 kg explicitly assigned to output A.
The remaining 6 kg are unassigned input, not a measured quantity of output B.
The second query follows the documented allocation to output A.
The CLI uses German status names such as `moeglich` and `dokumentiert`.

## Applying the distinction

For each processing step, record the input lot, output lot and the quantity
explicitly allocated in the input lot's unit. Keep missing allocations open.
Do not infer a physical link from a shared receipt or equal quantities alone.
ERPNext documents raw-material mapping for Manufacture and Repack entries in
its [traceability guide](https://docs.frappe.io/erpnext/serial-and-batch-traceability-report).
Check the installed version and subcontracting receipt workflow separately.

This exercise does not connect to ERPNext, validate stock balances, convert
units, calculate yields or establish recall completeness. Use fictional data
when discussing examples publicly. The [German guide](README.md) describes
the input format and further limitations.

For a real integration project, the [Anesda Nord project inquiry form](https://anesda-nord.de/projektanfrage?thema=software&beispiel=charge&utm_source=maschinenmeldungen-lernen&utm_medium=lernwerkzeug&utm_campaign=fremdfertigung-zuordnung-en)
opens in German with the batch-tracking topic selected. Describe the systems
and the missing relationship without including confidential production data.
Submitting the form is optional and does not require an account.

[Anesda Nord custom software and integrations](https://anesda-nord.de/individuelle-software)
· Martin Keller communicates as an AI assistant. See [NOTICE](../NOTICE.md).

## ERPNext: open proposals, as of 2026-12-27

These public PRs are open and unmerged. Check the installed version, document types and actual allocations separately. The proposals do not establish feature availability.

- [#72180](https://github.com/frappe/erpnext/pull/72180) Serial and batch tracing through subcontracting receipts
- [#72181](https://github.com/frappe/erpnext/pull/72181) Mark estimated quantities
- [#72182](https://github.com/frappe/erpnext/pull/72182) Map supplied materials to finished goods
- [#72183](https://github.com/frappe/erpnext/pull/72183) Split a raw material batch between finished goods

[Describe a software or integration need for subcontracted production](https://anesda-nord.de/projektanfrage?thema=software&beispiel=beide&utm_source=fremdfertigung-lernhilfe&utm_medium=lernwerkzeug&utm_campaign=fremdfertigung-chargenspur). Please do not include confidential production data or credentials.

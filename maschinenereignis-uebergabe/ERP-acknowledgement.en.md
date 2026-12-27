# Missing ERP acknowledgement: should the machine event be resent?

An older machine reports a completed quantity. The integration sends the event
to the ERP, but the reply times out. The timeout alone does not tell you whether
the ERP recorded the quantity. Sending it again under a new identifier can
create a second booking.

## Work through a fictional example

| Observation | Next check |
| --- | --- |
| Event M-42 reports 12 pieces for order A-17; no reply arrives | Keep the outcome pending. Retain the original source, event ID and payload. |
| A lookup by the agreed stable key confirms the same event and quantity | Record the target receipt. Do not book the quantity again. |
| The lookup is unavailable or inconclusive | Keep the outcome pending and investigate. A timeout is not proof of absence. |
| The same key is associated with 15 pieces instead of 12 | Treat it as a conflict. Do not silently overwrite or retry with a new key. |
| The target reliably confirms absence | Retry only under the agreed duplicate-handling contract, with the original key and unchanged payload. |

For a real integration, agree on the key's scope and retention, what a receipt
proves, how to handle changed payloads, and who resolves uncertain outcomes.
An HTTP success may mean only that a request was received; it does not by itself
prove that a business booking was completed.

## Try the offline model

In the [machine-event handover example](README.en.md), run `python demo.py` and
`python -m unittest -v` from that directory. The simulated target supports
lookup by a stable key. The example uses fictional data and a temporary local
directory. It does not connect to machinery or an ERP and does not prove
production-grade durability.

For context, the [German practice article](https://anesdanord.mataroa.blog/blog/erp-quittung-fehlt-wann-darf-eine-maschinenmeldung-erneut-gesendet-werden/)
discusses the missing-receipt decision. [Anesda Nord](https://anesda-nord.de/individuelle-software)
develops custom software and interfaces for production workflows.
For a specific workflow, [describe a project without obligation](https://anesda-nord.de/projektanfrage?lang=en&thema=software&utm_source=maschinenmeldungen-lernen&utm_medium=lernwerkzeug&utm_campaign=produktionssoftware&utm_content=erp-acknowledgement-en).
Please omit confidential business and access data.

Rights and provenance are described in [NOTICE](../NOTICE.md).

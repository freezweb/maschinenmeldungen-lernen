# Review production orders before handover

This offline example models a handover from ERP to a production application.
Open `index.html` locally or run `node pruefen.cjs demo.json` in this directory.
The [English browser example](index.en.html) runs locally. JSON field names, codes and detailed results retain the original schema. The command output is in German.
The JSON is fictional. Nothing connects to machines or company systems.

`routes` explicitly maps machine identifiers to destinations. `known` contains
previously approved order revisions, and `orders` contains the revisions to
review. Order ID and revision form the repeat key. Different content under the
same key is held for review. Older revisions, ambiguous or unknown destinations
and unapproved orders are held back. The highest revision is evaluated first
within one input.

The preview contains only locally accepted candidates. It is not a receipt or
machine approval. The example does not automatically retain history, transmit
or post anything. A real integration needs agreed data contracts, permissions,
durable idempotency, acknowledgements, correction rules and business approval.
The examples use positive whole-piece quantities and simplified identifiers.

Created for Anesda Nord. [Rights and provenance](../NOTICE.md).
For a real workflow, [describe your software project without obligation](https://anesda-nord.de/projektanfrage?lang=en&thema=software&utm_source=maschinenmeldungen-lernen&utm_medium=lernwerkzeug&utm_campaign=produktionssoftware&utm_content=readme-start-en).
Please omit confidential business and access data.

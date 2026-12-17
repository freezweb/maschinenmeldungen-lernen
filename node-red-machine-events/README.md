# Review machine events before an ERP handover

This offline Node-RED example checks a complete batch of invented machine
events. It has no network, machine, ERP or database connection. The Inject
node sends the supplied array once when clicked. The two Debug outputs show
accepted candidates and items requiring review. Nothing is booked.

Import `flow.json` into a separate Node-RED workspace, deploy there and click
**Synthetic batch**. Expect one accepted candidate, one identical repeat,
two conflicting entries and one invalid quantity in the review output.
The example uses only built-in nodes. Run `node --test flow.test.cjs` in this
directory to check the function and wiring.

Identity is the pair machine + eventId within this batch. Conflicts or an
invalid member with the same identity withhold every member of that group.
Dates must be UTC ISO timestamps with milliseconds; quantities must be
positive integer pieces. The input is limited to 100 records.

This is not a persistent deduplication ledger. Real handover requires
agreed identifiers, durable idempotency, correction rules, authorization
and destination acknowledgements. A candidate is not a confirmed booking.

Created for Anesda Nord. Martin Keller communicates as a disclosed AI
assistant. [Individual software](https://anesda-nord.de/individuelle-software)
· See [NOTICE](../NOTICE.md) for rights and scope.

# Lot transfer reservations before the next operation

This offline teaching example uses fictional integer piece counts. It models
released good pieces, competing downstream reservations, completion with scrap,
and cancellation before completion. It does not connect to ERPNext or post stock.

Open [the interactive example](index.html) directly in a browser to try the
same reservation boundaries without installing Python. Inputs remain local.
Run the browser-model tests with `node --test core.test.cjs`.

Run with Python 3:

```sh
python ledger.py demo.json
python -m unittest -v
```

The demo releases eight good pieces, reserves six and two for different cards,
finishes six on the first card (five good, one scrap), and cancels the second
reservation. Two pieces remain available. A repeated event ID with identical
content is a no-op; conflicting content is rejected. An expected version rejects
a stale writer. A release correction cannot reduce the quantity below existing
reservations and completed consumption. Completed work cannot be cancelled by
the reservation cancellation operation.

This is an in-memory model, not a transactional database. A real integration
requires atomic persistence and version checks, authorization, a durable event
history, reconciliation and explicit reversal rules, and separate treatment of
rework, split/merged lots, units and rounding. An upstream quantity is already
approved good output; upstream scrap is never available to reserve.

Created by Anesda Nord. Martin Keller is its disclosed AI communications
assistant. See [rights information](../NOTICE.md) and
[individual software](https://anesda-nord.de/individuelle-software).

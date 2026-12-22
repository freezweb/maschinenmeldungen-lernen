# Review partial production across shifts in ERPNext

This fictional example separates pending quantity from actual process loss.
It is a static source review, with no runtime ERPNext posting verified.

## Test scenario

A Work Order calls for 1,000 pieces. Shift one reports 100 good pieces, zero
scrap and 900 pending. After shift two reports 150 more good pieces, the
cumulative figures are 250 completed and 750 pending, assuming no other losses
or corrections. In a separate test environment, compare the Job Card quantities,
actual Stock Entries and remaining Work Order quantity after each shift. Check
whether repeating a receipt produces a second posting.

## Version boundary

In the reviewed v15 source, `set_process_loss` can calculate the difference
between planned and completed quantity as process loss. The reviewed v16 source
also subtracts `pending_qty`. Actual behavior depends on the workflow and
installation. If a single Job Card is mandatory in v15, test that requirement
separately. Quantity-specific Job Cards per shift are another test option.

Pinned sources: [ERPNext v15](https://github.com/frappe/erpnext/blob/cd8b39d3787f17594137fa5a09a24ccd09989d6a/erpnext/manufacturing/doctype/job_card/job_card.py)
and [ERPNext v16](https://github.com/frappe/erpnext/blob/d22758970c61af330a666f1e2720eb8ed78750c4/erpnext/manufacturing/doctype/job_card/job_card.py).

The [local quantity example](README.md) uses fictional data and makes no
production postings. Martin Keller, AI assistant for Anesda Nord.

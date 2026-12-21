# Review a machine event after an uncertain handoff

This offline example distinguishes an identical repeat from a conflicting
quantity. A separate simulated target provides a lookup receipt after a
process restart. All data is fictional.

Run `python demo.py` and `python -m unittest -v` in this directory.
Python 3 and a local filesystem supporting hard links are required.
The demo uses a temporary directory. It does not connect to machinery or ERP.

The immutable intake record contains the event and pending delivery intent.
The simulated target supports lookup by a stable key. An unavailable lookup
leaves the outcome pending. Tests cover concurrent intake and a process exit
after target acceptance. Power-loss durability, distributed filesystem behavior,
permissions, retention and a complete conflict audit are outside this model.
See [NOTICE](../NOTICE.md) for rights and provenance.

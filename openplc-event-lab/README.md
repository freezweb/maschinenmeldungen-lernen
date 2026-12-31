# Offline machine-event lab for OpenPLC

This IEC 61131-3 Structured Text example processes seven synthetic events, one per PLC scan. Each event carries a source boot identifier, a counter and a batch number. A new boot identifier lets the same counter represent a different event. A duplicate keeps the original batch. A conflicting batch is flagged, and a full ledger refuses new keys.

Paste the contents of the program into an offline OpenPLC ST program POU, keeping its declarations and body in the appropriate editor panes. Assign the POU to a cyclic task and restart the local simulation to reset the fixtures. After seven task cycles, expect Finished = TRUE, Failures = 0, Used = 3 and Outcome = 4. Outcome values are 1 new, 2 repeat, 3 conflict and 4 full. Finished freezes the final result.

Run the independent reference tests offline with Python 3.10+ and no dependencies:

    python test_reference.py

The reference tests read the fixture arrays from the ST source and compare them with a separate dictionary-based model.

The ST was also compiled with MATIEC (beremiz/matiec commit
`dd35fae5004b5c678a8e31d0afe96fd504f7166b`). Its generated C was built with
GCC and executed by `harness.c` for seven scans. All expected outcomes
matched, with zero failures and three retained keys. The successful run used zero-initialized storage. This checks generated
logic on the host. The OpenPLC editor and simulator were not independently run.

The checked MATIEC invocation used a temporary copy configured for MATIEC with
a configuration assigning the program to a cyclic task.
Use OpenPLC's project configuration and ST import for the normal simulator path.
The C harness is intended for corresponding MATIEC-generated POUS files.

This AI-assisted learning example uses no addressed variables, physical I/O, network, real equipment or customer data. It has a three-entry volatile ledger for a single synthetic source. Source identity, persistence, boot ID uniqueness, counter rollover, recovery and ERP delivery are outside the example.

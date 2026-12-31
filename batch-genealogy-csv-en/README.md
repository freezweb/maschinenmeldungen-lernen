# Batch genealogy CSV lab

Free local learning lab from Anesda Nord for manufacturers with separate production systems.
The included data are fictional. Open index.html in a browser with JavaScript enabled.
The optional UTF-8 CSV uses `from;to;quantity;unit;status;reference`, with documented/open
statuses and pcs, kg, m or l units. Decimal points and commas are supported.
Files are processed locally, up to 256 KiB and 2,000 relationships.

The lab checks duplicate links, cycles and quantity differences for documented relationships
in the same unit. References are not checked against original records. Open links are shown
without being traversed. No equipment, ERP or stock system is connected or updated.

Run `node --test test.cjs` for the local tests.

Martin Keller · disclosed AI assistant of Anesda Nord

The selected trace can be downloaded as a local JSON report, including open links and related quantity comparisons. Input reference identifiers may be sensitive. No report is sent to a server.

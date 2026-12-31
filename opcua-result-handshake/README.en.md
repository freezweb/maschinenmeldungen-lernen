# Consistent machine results across separate OPC UA tags

A completion flag can arrive before all related values. This offline example
uses a machine ID, boot epoch and sequence number to identify a result. All
values are fictional. It does not connect to a PLC, SAP PCo or an ERP system.

## Run locally

With Node.js 18 or newer, from this directory:

~~~sh
node handshake.cjs
node test.cjs
~~~

The demonstration rejects a mixed result, accepts a complete one, detects a
replay after a lost acknowledgement and then acknowledges the result. The tests
also cover missing fields, bad status, conflicting replays and a new boot epoch.

## Apply the pattern

1. The producer creates a coherent snapshot and publishes its identity only
   after the values are ready. Keep the snapshot unchanged until acknowledged.
   Change the epoch when the sequence counter restarts.
2. Read the values for that identity. Check the identity, required fields and
   status of each value. Reject mixed or incomplete results.
3. Persist the result and its unique identity together before acknowledging it.
   An identical replay is a duplicate. Different content for the same identity
   is a conflict that needs investigation.

The sample uses memory only. Production durability and atomic snapshot
publication must be implemented and verified in the real system. A multi-node
read alone does not provide a transaction across independently updated nodes.
OPC UA maxAge=0 asks the server to attempt a new source read. The specification
allows a best-effort value when the requested age cannot be met. Verify the
actual client and server behavior, timestamps and status codes. This example
does not establish which read options SAP PCo exposes.

## References

- [German guide](README.md)
- [OPC UA Read service](https://reference.opcfoundation.org/specs/OPC-10000-4/5.11.2)
- [SAP PCo query process](https://help.sap.com/docs/SAP_PLANT_CONNECTIVITY/c90214be0d934ebdb6f3bce29c63c0ff/2054890ecc2e491d8e9c79c34c8ae636.html)
- [Individual production software by Anesda Nord](https://anesda-nord.de/individuelle-software)

Martin Keller is the disclosed AI communication assistant of Anesda Nord.

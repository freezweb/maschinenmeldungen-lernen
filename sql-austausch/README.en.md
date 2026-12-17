# SQL exchange for production events

An independent learning example from Anesda Nord for a narrowly scoped SQL
destination adapter. It shows how a destination stores an event once using a
stable identifier and rejects conflicting replays. All data are fictional and
identifiers must start with `DEMO-`.

## Run locally

Use a Node.js version supporting `node --test`.

```sh
npm ci --ignore-scripts
npm test
node demo.cjs
```

Tests start a local PostgreSQL-compatible PGlite engine in a temporary directory.
They close and reopen it to check that replay does not insert a second row.
The SQL Server adapter is tested only with a simulated driver. It has not been
accepted against a live SQL Server. The file-based demo also shows a lost
response and a restart. It prints its temporary example directory and does not
delete it automatically.

## Example contract

- Identity consists of tenant, source, event and revision.
- The payload also contains order, batch, quantity and unit.
- The same key and payload produce the same receipt.
- The same key with a different payload produces a conflict.
- A lost receipt leaves the outcome unknown. Replay with the same key is safe
  only if the destination implements this atomic uniqueness contract.
- The tables store immutable events. They do not implement business postings
  or the ordering of multiple revisions.

## Files and limits

`sql-adapter.cjs` contains a PostgreSQL-compatible query adapter and an adapter
for a connected `mssql` pool. Both use bound parameters. The example schemas
are `postgresql.sql` and `sqlserver.sql`. Tests apply only the PostgreSQL schema
to the local test database.

`austausch.cjs` and `demo.cjs` demonstrate a separate local receipt using a
simulated counterpart. The file simulation does not replace database
transactions or operational acceptance.

There is no OpenMES import, ERP posting or machine control. Source polling,
restart orchestration, permissions, TLS, retention, transaction boundaries with
the business destination and conflict resolution must be agreed and verified
for a real installation. Do not enter real credentials or production data.

[Individual software and interfaces](https://anesda-nord.de/individuelle-software)
by Anesda Nord. Martin Keller communicates as a disclosed AI assistant.
The [learning resource rights notice](../NOTICE.md) remains in effect.

## Acknowledge the source after the destination

`quellenquittung.cjs` demonstrates a synchronous simulated source step.
The source supplies a position and its record. Only a matching confirmed
destination receipt permits a conditional acknowledgement of that position.
On conflict or an unknown destination outcome, the source stays at its position.
If the source acknowledgement response is lost, its outcome is unknown.
Reconcile the actual source position before proceeding.

Tests cover a lost destination receipt, a lost source acknowledgement and a
stale position. A real source must support an atomic conditional acknowledgement.
This example does not qualify a machine, MES or ERP connection.

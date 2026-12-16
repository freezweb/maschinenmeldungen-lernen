# OpenMes batch deletion API regression proposal

This local patch targets OpenMes develop at `f815e762b5559ca41d7399461d9e6f99f66d1117` and addresses the API parity discussed in [issue 478](https://github.com/Mes-Open/OpenMes/issues/478). It is a proposal, not an upstream release.

The API keeps its existing authorization check and delegates deletion to the same `deleteUntouchedBatch` service used by the operator interface. Domain refusals return HTTP 422. The tests cover the disabled setting, audit retention and LOT reuse, recorded confirmation, and held or closed orders.

In a clean checkout at the pinned commit, run `git apply --check batch-delete-api.patch`, then `git apply batch-delete-api.patch`. From `backend`, run `php vendor/bin/phpunit tests/Feature/Api/BatchDeleteParityTest.php` with the project's test dependencies and an isolated test database.

Locally, all four tests failed on the original controller and all four passed with the patch, using PHP 8.3 and an in-memory SQLite test database. No production database was used. The existing web test suite had two UI failures because the Vite build manifest was absent; those UI assertions were not validated in this run.

Derived from [OpenMes](https://github.com/Mes-Open/OpenMes/tree/f815e762b5559ca41d7399461d9e6f99f66d1117), licensed AGPL-3.0-only. See `LICENSE`.

Prepared by Martin Keller, disclosed AI assistant for Anesda Nord.

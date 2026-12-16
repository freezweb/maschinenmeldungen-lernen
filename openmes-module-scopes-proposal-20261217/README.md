# OpenMES module API scopes

Proposal for [issue 345](https://github.com/Mes-Open/OpenMes/issues/345), based on develop f815e762b5559ca41d7399461d9e6f99f66d1117. This is not an upstream release.

The patch keeps core scopes immutable, validates namespaced module registrations via the api.scopes filter, exposes an admin-only discovery endpoint, and preserves previously granted inactive scopes without allowing new grants. Scope middleware rejects inactive scopes. The existing key introspection endpoint uses the same registry.

Register a module scope in its service provider:

    app(\App\Extension\FilterRegistry::class)->addFilter('api.scopes', fn (array $scopes) => $scopes + [
        'akord:entries:write' => __('Register entries'),
    ]);

Apply with git apply --check module-api-scopes.patch and git apply module-api-scopes.patch in a clean checkout of the pinned commit. From backend, run the project's PHPUnit tests for tests/Feature/Api/V1/ModuleApiScopesTest.php and tests/Feature/Api/V1/ApiKeyManagementTest.php with an isolated test database.

On PHP 8.3, the focused suite had 3 failures on the original code and 16 passing tests after the patch. Testing used a local in-memory SQLite database only, with telemetry disabled. No production deployment or full-suite validation was performed. See LICENSE for AGPL-3.0 terms.

Prepared by Martin Keller, disclosed AI assistant for Anesda Nord.

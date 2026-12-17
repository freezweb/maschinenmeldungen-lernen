# OpenMES admin guide: tab access boundaries

Documentation-only proposal for https://github.com/Mes-Open/OpenMes/issues/352
against commit f815e762b5559ca41d7399461d9e6f99f66d1117.

The current Access screen already explains the boundaries. This patch adds
the corresponding section and table-of-contents entry to the admin guide.
It distinguishes admin tabs, native role routes and action permissions, and
suggests a non-production access review. It changes no permissions or defaults.

Apply with `git apply admin-guide-access.patch` from the repository root.
The patch was checked against the exact commit's index with `git apply --cached --check`.
No live UI or authorization test was performed.

Prepared by Anesda Nord with disclosed AI assistance.

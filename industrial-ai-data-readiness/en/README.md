# Check machine events before AI analysis

[Open the English browser example](https://freezweb.github.io/maschinenmeldungen-lernen/industrial-ai-data-readiness/en/)
or use the [German guide](../README.md).

The six fictional scenarios share the same validation and scoring code as the
German example. Repeated events count once, conflicting identities are excluded,
and measurements outside the training range are not scored. The example makes no
machine connection or production decision. Its threshold is not a safety limit.

Run the interface checks from this directory with `node --test browser.test.mjs`.
For local browser use, serve the repository root with a local HTTP server so
that the browser can load the shared modules.

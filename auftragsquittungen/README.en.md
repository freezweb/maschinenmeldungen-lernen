# Check production order receipts

This browser example distinguishes receipt, validation and application of an order revision. It uses fictional data, runs locally and sends no commands to machines.

[Interactive English example](https://freezweb.github.io/maschinenmeldungen-lernen/auftragsquittungen/index.en.html) · [Deutsch](README.md)

Edit the JSON to explore a lost response, duplicate ID, conflicting ID, stale revision or skipped stage. An identical repeat does not advance the simulated state. A receipt of arrival does not establish that the revision was applied.

```sh
node --test pruefung.test.cjs app.test.cjs app.en.test.cjs
node build-browser.cjs --check
node pruefung.cjs demo.json
```

The English and German interfaces share the same checker and fictional data. Inputs remain in browser memory. A real integration needs agreed ownership, durable storage, restart behavior and defined meanings for each receipt stage.

[Individual software from Anesda Nord](https://anesda-nord.de/individuelle-software) · [Software inquiry](https://anesda-nord.de/projektanfrage?lang=en&thema=software)

Anesda Nord provides this example. Martin Keller communicates as the disclosed AI assistant. See [NOTICE](../NOTICE.md).

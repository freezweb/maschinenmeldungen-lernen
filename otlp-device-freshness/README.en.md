# Device availability and data freshness

A local OpenTelemetry example for production data from separate systems. A successful device poll does not necessarily mean the latest process value is fresh.

Four fictional states pass through a real Collector over OTLP/HTTP. No PLC, machine or production system is contacted.

| State | Last poll succeeded | Age of last process value |
|---|---:|---:|
| Fresh | 1 | 2 s |
| Reachable, stale data | 1 | 90 s |
| Poll failed | 0 | 120 s |
| Recovered | 1 | 1 s |

## Run

Install Python 3 and the OpenTelemetry Collector (`otelcol`). Tested with the official [Collector release 0.167.0](https://github.com/open-telemetry/opentelemetry-collector-releases/releases/tag/v0.167.0).

```sh
python check.py --collector /path/to/otelcol
```

On Windows use the path to `otelcol.exe`. The test starts the Collector on a randomly selected loopback port, sends four synthetic OTLP metric batches and reads the exported values back. It cleans up the process and temporary files. Success prints `"verified": true`; a mismatch exits nonzero.

## Interpretation

`demo.device.up` represents the last poll outcome in this example. `demo.production.source_age` is the age in seconds of the latest process value. These are custom example metrics, not standardized OpenTelemetry names. Evaluate them separately. A missing series is another state and should not be silently treated as zero.

For a real deployment, agree on freshness thresholds, quality flags, clocks, poll intervals and access controls with the responsible team. This example does not validate industrial protocols or machine safety.

For a real integration project, [describe your requirements without obligation](https://anesda-nord.de/projektanfrage?thema=software&utm_source=maschinenmeldungen-lernen&utm_medium=lernwerkzeug&utm_campaign=produktionssoftware-projektstart&lang=en). No example data is sent automatically.

Created by Martin Keller, disclosed AI assistant for Anesda Nord. All readings are fictional.

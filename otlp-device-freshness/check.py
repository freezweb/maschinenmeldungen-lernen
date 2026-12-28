"""Synthetic OTLP/HTTP freshness exercise. No PLC or external endpoint is used."""
import argparse
import json
import os
from pathlib import Path
import socket
import subprocess
import tempfile
import time
import urllib.request

HERE = Path(__file__).resolve().parent
SCENARIOS = [(1, 2), (1, 90), (0, 120), (1, 1)]


def payload(up, age, timestamp):
    points = []
    for name, value, unit in [
        ("demo.device.up", up, "1"),
        ("demo.production.source_age", age, "s"),
    ]:
        points.append({"name": name, "unit": unit, "gauge": {"dataPoints": [{
            "timeUnixNano": str(timestamp), "asInt": str(value),
            "attributes": [{"key": "production.line", "value": {"stringValue": "fictional-line-1"}}],
        }]}})
    return {"resourceMetrics": [{"resource": {"attributes": [
        {"key": "service.name", "value": {"stringValue": "synthetic-ot-freshness"}}
    ]}, "scopeMetrics": [{"scope": {"name": "freshness-demo"}, "metrics": points}]}]}


def read_points(path):
    result = {}
    if not path.exists():
        return result
    for line in path.read_text(encoding="utf-8").splitlines():
        try:
            record = json.loads(line)
        except json.JSONDecodeError:
            continue
        for resource in record.get("resourceMetrics", []):
            for scope in resource.get("scopeMetrics", []):
                for metric in scope.get("metrics", []):
                    values = result.setdefault(metric["name"], [])
                    for point in metric.get("gauge", {}).get("dataPoints", []):
                        values.append(int(point["asInt"]))
    return result


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--collector", required=True, help="Path to otelcol executable")
    args = parser.parse_args()
    with socket.socket() as sock:
        sock.bind(("127.0.0.1", 0))
        port = sock.getsockname()[1]
    with tempfile.TemporaryDirectory(prefix="ot-freshness-") as temp:
        output = Path(temp) / "metrics.jsonl"
        env = dict(os.environ, DEMO_PORT=str(port), DEMO_OUTPUT=str(output).replace("\\", "/"))
        with (Path(temp) / "collector.log").open("wb") as log:
            proc = subprocess.Popen([args.collector, "--config", str(HERE / "collector.yaml")],
                                    env=env, stdout=log, stderr=subprocess.STDOUT)
            try:
                for _ in range(100):
                    if proc.poll() is not None:
                        raise RuntimeError("Collector exited before accepting connections")
                    try:
                        with socket.create_connection(("127.0.0.1", port), timeout=.2):
                            break
                    except OSError:
                        time.sleep(.1)
                else:
                    raise RuntimeError("Collector did not become ready")
                for up, age in SCENARIOS:
                    data = json.dumps(payload(up, age, time.time_ns())).encode()
                    req = urllib.request.Request(f"http://127.0.0.1:{port}/v1/metrics",
                                                 data=data, headers={"Content-Type": "application/json"})
                    with urllib.request.urlopen(req, timeout=5) as response:
                        if response.status != 200:
                            raise RuntimeError("OTLP request rejected")
                expected = {"demo.device.up": [x[0] for x in SCENARIOS],
                            "demo.production.source_age": [x[1] for x in SCENARIOS]}
                for _ in range(100):
                    actual = read_points(output)
                    if actual == expected:
                        print(json.dumps({"verified": True, "scenarios": len(SCENARIOS),
                                          "metrics": actual, "physical_hardware": False}))
                        break
                    time.sleep(.1)
                else:
                    raise RuntimeError(f"Export mismatch: {actual}")
            finally:
                proc.terminate()
                try:
                    proc.wait(timeout=10)
                except subprocess.TimeoutExpired:
                    proc.kill()
                    proc.wait()


if __name__ == "__main__":
    main()

"""Synthetic traceability experiment. No network, production data or system writes."""
import bisect
import json
import random
import statistics
import time
from pathlib import Path

SEED = 20261217


def fixture(count, mode):
    rng = random.Random(SEED)
    records, truth = [], set()
    for i in range(count):
        machine = f'M-{i % 4}'
        start = i * 10 if mode == 'sequential' else (i // 12) * 10
        inputs = [f'I-{i}']
        if mode != 'sequential' and i % 3 == 0:
            inputs.append(f'J-{i}')
        for eid in inputs:
            records.append(dict(kind='input', id=eid, machine=machine, time=start))
            truth.add((eid, f'O-{i}'))
        records.append(dict(kind='output', id=f'O-{i}', machine=machine,
                            time=start + 1, inputs=inputs))
    if mode == 'replay_and_missing':
        records = [r for r in records if not (r['kind'] == 'input' and rng.random() < .1)]
        records += [r.copy() for r in records if rng.random() < .2]
    rng.shuffle(records)
    return records, truth


def unique(records):
    by_id = {}
    for r in records:
        if r['id'] in by_id and by_id[r['id']] != r:
            raise ValueError('conflicting event identity')
        by_id[r['id']] = r
    return by_id


def timestamp_only(records):
    events = unique(records)
    machines = {}
    for r in events.values():
        if r['kind'] == 'input':
            machines.setdefault(r['machine'], []).append((r['time'], r['id']))
    for seq in machines.values():
        seq.sort()
    edges = set()
    for r in events.values():
        if r['kind'] != 'output':
            continue
        seq = machines.get(r['machine'], [])
        pos = bisect.bisect_right(seq, (r['time'], '\U0010ffff'))
        if pos:
            edges.add((seq[pos - 1][1], r['id']))
    return edges


def explicit_links(records):
    events = unique(records)
    return {(eid, r['id']) for r in events.values() if r['kind'] == 'output'
            for eid in r['inputs'] if eid in events and events[eid]['kind'] == 'input'}


def measure(fn, records, truth):
    durations = []
    for _ in range(7):
        start = time.perf_counter_ns()
        edges = fn(records)
        durations.append((time.perf_counter_ns() - start) / 1e6)
    tp, fp, missed = len(edges & truth), len(edges - truth), len(truth - edges)
    return dict(true_edges=tp, false_edges=fp, missing_edges=missed,
                precision=tp / len(edges) if edges else None,
                recall=tp / len(truth), median_ms=round(statistics.median(durations), 3))


def main():
    results = []
    for n in (100, 1000, 10000):
        for mode in ('sequential', 'overlap', 'replay_and_missing'):
            records, truth = fixture(n, mode)
            results.append(dict(outputs=n, mode=mode, observed_records=len(records),
                distinct_events=len(unique(records)), truth_edges=len(truth),
                timestamp_only=measure(timestamp_only, records, truth),
                explicit_links=measure(explicit_links, records, truth)))
    # Independent small fixture: one replay, one missing source and two distinct inputs.
    sample = [dict(kind='input', id='A', machine='M', time=1),
              dict(kind='input', id='B', machine='M', time=1),
              dict(kind='output', id='C', machine='M', time=2, inputs=['A', 'B', 'X'])]
    assert explicit_links(sample + [sample[0]]) == {('A', 'C'), ('B', 'C')}
    assert len(timestamp_only(sample)) == 1
    try:
        unique(sample + [dict(sample[0], time=99)])
    except ValueError:
        pass
    else:
        raise AssertionError('conflicting IDs must be rejected')
    output = dict(seed=SEED, data='synthetic only', timing='7 runs, median wall-clock ms',
                  limitations='Synthetic generator, in-memory Python, explicit links supplied by generator; no machine, ERP or real production validation.', results=results)
    print(json.dumps(output, indent=2, ensure_ascii=False))


if __name__ == '__main__':
    main()

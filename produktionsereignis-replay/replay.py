"""Deterministic synthetic replay experiment. No network or production systems."""
import collections
import hashlib
import json
import random
from pathlib import Path



def scenario(seed=2912, orders=40):
    rng = random.Random(seed)
    canonical, deliveries = {}, []
    for i in range(orders):
        order = f'F{i:03}'
        start = i * 31
        for revision, offset in enumerate((0, 3, 10), 1):
            key = f'{order}:{revision}'
            quantity = rng.randint(2, 20)
            canonical[key] = (order, quantity)
            for delay in (0, 1, 14):
                deliveries.append((start + offset + delay, order, key, quantity))
        # A conflicting retry arrives after all canonical deliveries for this order.
        deliveries.append((start + 30, order, f'{order}:1', canonical[f'{order}:1'][1] + 7))
    return canonical, sorted(deliveries)


def process(deliveries, mode):
    totals = collections.Counter()
    seen, last, conflicts, accepted = {}, {}, 0, 0
    for timestamp, order, key, quantity in deliveries:
        if mode == 'keyed':
            if not key:
                conflicts += 1
                continue
            if key in seen:
                conflicts += seen[key] != (order, quantity)
                continue
            seen[key] = (order, quantity)
        elif mode == 'window':
            if order in last and timestamp - last[order] < 5:
                continue
            last[order] = timestamp
        elif mode != 'append':
            raise ValueError(mode)
        totals[order] += quantity
        accepted += 1
    return totals, accepted, conflicts


def experiment():
    canonical, deliveries = scenario()
    expected = collections.Counter()
    for order, quantity in canonical.values():
        expected[order] += quantity
    results = {}
    for mode in ('append', 'window', 'keyed'):
        totals, accepted, conflicts = process(deliveries, mode)
        results[mode] = dict(accepted=accepted, quarantined=conflicts,
            total_quantity=sum(totals.values()),
            orders_with_wrong_total=sum(totals[o] != q for o, q in expected.items()),
            absolute_quantity_error=sum(abs(totals[o] - q) for o, q in expected.items()))
    assert results['keyed']['absolute_quantity_error'] == 0
    assert results['keyed']['quarantined'] == 40
    assert results['window']['orders_with_wrong_total'] > 0
    assert results['append']['orders_with_wrong_total'] > 0
    assert process([(0, 'A', None, 2)], 'keyed') == (collections.Counter(), 0, 1)
    return dict(seed=2912, orders=len(expected), canonical_events=len(canonical),
        deliveries=len(deliveries), expected_quantity=sum(expected.values()), results=results,
        assumptions=['Quantities are additive movements, not replacement snapshots.',
                     'Canonical event arrives before its conflicting retry.',
                     'No claim of production performance or correctness with untrusted first events.'])


if __name__ == '__main__':
    result = experiment()
    result['source_sha256'] = hashlib.sha256(Path(__file__).read_bytes()).hexdigest()
    print(json.dumps(result, ensure_ascii=False, indent=2))

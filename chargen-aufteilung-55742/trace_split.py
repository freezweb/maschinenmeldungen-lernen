"""Offline comparison of requested and consumed fictional batch quantities."""
import json
import sys
from collections import Counter


def compare(transfers, consumption):
    """Compare by (item, warehouse, batch); never infer source-row provenance."""
    def totals(rows):
        if not isinstance(rows, list) or len(rows) > 100:
            raise ValueError('Expected at most 100 rows')
        result = Counter()
        for row in rows:
            if not isinstance(row, dict):
                raise ValueError('Invalid row')
            key = tuple(row.get(field) for field in ('item', 'warehouse', 'batch'))
            qty = row.get('qty')
            if not all(isinstance(v, str) and v.strip() == v and v for v in key):
                raise ValueError('Missing or invalid identity')
            if type(qty) is not int or qty <= 0:
                raise ValueError('Expected positive integer pieces')
            result[key] += qty
        return result

    available, used = totals(transfers), totals(consumption)
    rows = []
    for key in sorted(available.keys() | used.keys()):
        remaining = available[key] - used[key]
        rows.append(dict(zip(('item', 'warehouse', 'batch'), key),
                         transferred=available[key], consumed=used[key], remaining=remaining))
    return {'quantity_check': 'review' if any(r['remaining'] < 0 for r in rows) else 'consistent',
            'source_row_provenance': 'not_verified', 'rows': rows}


if __name__ == '__main__':
    try:
        data = json.load(sys.stdin)
        print(json.dumps(compare(data['transfers'], data['consumption']), indent=2))
    except (ValueError, KeyError, TypeError) as exc:
        print(str(exc), file=sys.stderr)
        sys.exit(2)

"""Offline, fictional lot-transfer model. No ERP connection or stock posting."""
import copy
import json
import sys


class Ledger:
    def __init__(self):
        self.version = 0
        self.lots = {}
        self.reservations = {}
        self.events = {}

    @staticmethod
    def quantity(value):
        if type(value) is not int or value < 0 or value > 1_000_000_000:
            raise ValueError('quantity must be a nonnegative integer')
        return value

    def available(self, lot):
        used = sum((r['quantity'] if r['state'] == 'reserved' else r['consumed'])
                   for r in self.reservations.values() if r['lot'] == lot)
        return self.lots.get(lot, 0) - used

    def apply(self, event, expected_version):
        event = copy.deepcopy(event)
        event_id = event['id']
        if not isinstance(event_id, str) or not event_id:
            raise ValueError('event ID required')
        if event_id in self.events:
            if self.events[event_id] != event:
                raise ValueError('conflicting event ID')
            return 'duplicate'
        if type(expected_version) is not int or expected_version != self.version:
            raise ValueError('stale version: reload before retry')
        kind = event['kind']
        if kind == 'release':
            lot = event['lot']
            qty = self.quantity(event['good'])
            if not isinstance(lot, str) or not lot:
                raise ValueError('lot required')
            committed = self.lots.get(lot, 0) - self.available(lot)
            if qty < committed:
                raise ValueError('release correction below committed quantity')
            self.lots[lot] = qty
        elif kind == 'reserve':
            key, lot = event['reservation'], event['lot']
            qty = self.quantity(event['quantity'])
            if not isinstance(key, str) or not key or key in self.reservations:
                raise ValueError('reservation ID missing or already used')
            if lot not in self.lots or qty == 0 or qty > self.available(lot):
                raise ValueError('insufficient released quantity')
            self.reservations[key] = dict(lot=lot, quantity=qty, state='reserved', consumed=0)
        elif kind in ('finish', 'cancel'):
            key = event['reservation']
            r = self.reservations.get(key)
            if not r or r['state'] != 'reserved':
                raise ValueError('reservation is not active')
            if kind == 'finish':
                good, scrap = self.quantity(event['good']), self.quantity(event['scrap'])
                if good + scrap > r['quantity']:
                    raise ValueError('completion exceeds reservation')
                r.update(state='finished', consumed=good + scrap, good=good, scrap=scrap)
            else:
                r.update(state='cancelled', consumed=0)
        else:
            raise ValueError('unknown event kind')
        self.events[event_id] = event
        self.version += 1
        return 'applied'

    def snapshot(self):
        return dict(version=self.version, available={k: self.available(k) for k in self.lots},
                    reservations=copy.deepcopy(self.reservations))


if __name__ == '__main__':
    with open(sys.argv[1], encoding='utf8') as f:
        events = json.load(f)
    ledger = Ledger()
    for event in events:
        ledger.apply(event, ledger.version)
    print(json.dumps(ledger.snapshot(), indent=2))

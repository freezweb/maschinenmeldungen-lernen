"""Offline teaching model for explicit material provenance. No ERP writes."""
from fractions import Fraction
import json
from pathlib import Path
import re
import sys


def amount(value, *, zero=False):
    if isinstance(value, bool) or not isinstance(value, (str, int)):
        raise ValueError('Mengen und Preise als Dezimaltext oder ganze Zahl angeben')
    if not re.fullmatch(r'[0-9]+(?:\.[0-9]+)?', str(value)):
        raise ValueError('Dezimalpunkt verwenden, keine Brüche oder Vorzeichen')
    try:
        n = Fraction(value)
    except (ValueError, ZeroDivisionError):
        raise ValueError('Ungültiger Zahlenwert') from None
    if n < 0 or (n == 0 and not zero):
        raise ValueError('Menge muss positiv sein')
    return n


def units(value):
    n = amount(value)
    if n.denominator != 1:
        raise ValueError('Fertigteilzahl muss ganzzahlig sein')
    return n


def unique_fields(pairs):
    result = {}
    for key, value in pairs:
        if key in result:
            raise ValueError('Doppeltes Feld im JSON')
        result[key] = value
    return result


def review(sources, outputs, returns):
    """All quantities use kg, except finished units. Explicit allocation is required."""
    stock = {key: (amount(row['kg']), amount(row['eur_per_kg'], zero=True))
             for key, row in sources.items()}
    allocations, made = {}, {}
    assigned = dict.fromkeys(stock, Fraction(0))
    for key, row in outputs.items():
        made[key] = units(row['units'])
        if not row.get('sources'):
            raise ValueError('Quellzuordnung für Fertigungseintrag fehlt')
        allocations[key] = {}
        for source, value in row['sources'].items():
            if source not in stock:
                raise ValueError('Unbekannte Quellzeile')
            qty = amount(value)
            allocations[key][source] = qty
            assigned[source] += qty
            if assigned[source] > stock[source][0]:
                raise ValueError('Mehr zugeordnet als in der Quellzeile verbraucht')
    returned_units = dict.fromkeys(made, Fraction(0))
    returned_kg = dict.fromkeys(stock, Fraction(0))
    results = []
    for row in returns:
        key = row['output']
        if key not in made:
            raise ValueError('Unbekannter Fertigungseintrag')
        count = units(row['units'])
        returned_units[key] += count
        if returned_units[key] > made[key]:
            raise ValueError('Mehr Fertigteile zurückgegeben als hergestellt')
        lines, value = {}, Fraction(0)
        for source, qty in allocations[key].items():
            # The example assumes uniform usage within this one output entry.
            part = qty * count / made[key]
            returned_kg[source] += part
            if returned_kg[source] > stock[source][0]:
                raise ValueError('Quellmenge bereits zurückgegeben')
            lines[source] = part
            value += part * stock[source][1]
        results.append(dict(output=key, units=count, kg_by_source=lines, eur=value))
    return results


if __name__ == '__main__':
    path = Path(sys.argv[1]) if len(sys.argv) > 1 else Path(__file__).with_name('beispiel.json')
    try:
        data = json.loads(path.read_text(encoding='utf-8'), object_pairs_hook=unique_fields)
        result = review(data['sources'], data['outputs'], data['returns'])
        print(json.dumps(result, default=str, ensure_ascii=False, indent=2))
    except (KeyError, ValueError, OSError, TypeError) as error:
        print('Prüfung abgebrochen:', error, file=sys.stderr)
        raise SystemExit(1)

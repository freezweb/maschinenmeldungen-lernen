import json
from pathlib import Path
import unittest
from fractions import Fraction
from zuordnung import amount, review, unique_fields


class AssignmentTests(unittest.TestCase):
    def setUp(self):
        self.data = json.loads(Path(__file__).with_name('beispiel.json').read_text(encoding='utf-8'))

    def run_review(self):
        return review(**self.data)

    def test_partial_returns_keep_source_and_value(self):
        a, b = self.run_review()
        self.assertEqual(a['kg_by_source'], {'DEMO-CHARGE-A': 4})
        self.assertEqual(b['kg_by_source'], {'DEMO-CHARGE-B': 6})
        self.assertEqual((a['eur'], b['eur']), (16, 42))

    def test_repeated_returns_cannot_exceed_output(self):
        self.data['returns'] += [{'output': 'FERTIG-1', 'units': 2}]
        self.run_review()
        self.data['returns'] += [{'output': 'FERTIG-1', 'units': 1}]
        with self.assertRaises(ValueError): self.run_review()

    def test_source_cannot_be_allocated_twice(self):
        self.data['outputs']['FERTIG-2']['sources'] = {'DEMO-CHARGE-A': '12'}
        with self.assertRaises(ValueError): self.run_review()

    def test_missing_provenance_is_not_inferred(self):
        self.data['outputs']['FERTIG-1']['sources'] = {}
        with self.assertRaises(ValueError): self.run_review()

    def test_unknown_source_and_output_rejected(self):
        self.data['returns'][0]['output'] = 'UNKNOWN'
        with self.assertRaises(ValueError): self.run_review()
        self.data['returns'] = []
        self.data['outputs']['FERTIG-1']['sources'] = {'UNKNOWN': '1'}
        with self.assertRaises(ValueError): self.run_review()

    def test_zero_price_and_exact_fraction(self):
        self.data['sources']['DEMO-CHARGE-A']['eur_per_kg'] = '0'
        self.assertEqual(self.run_review()[0]['eur'], 0)
        self.assertEqual(amount('0.125'), Fraction(1, 8))
        for value in ('NaN', '-1', '', True, 0, '1/2', '1e3'):
            with self.assertRaises(ValueError): amount(value)

    def test_fractional_finished_units_and_duplicate_fields_rejected(self):
        self.data['returns'][0]['units'] = '0.5'
        with self.assertRaises(ValueError): self.run_review()
        with self.assertRaises(ValueError): unique_fields([('a', 1), ('a', 2)])


if __name__ == '__main__': unittest.main()

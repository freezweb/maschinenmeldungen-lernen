import unittest
from trace_split import compare


def row(batch, qty):
    return dict(item='PART-A', warehouse='WIP', batch=batch, qty=qty)


class TraceSplitTests(unittest.TestCase):
    def test_full_consumption(self):
        result = compare([row('A', 5), row('B', 5)], [row('A', 5), row('B', 5)])
        self.assertEqual(result['quantity_check'], 'consistent')
        self.assertEqual([r['remaining'] for r in result['rows']], [0, 0])
        self.assertEqual(result['source_row_provenance'], 'not_verified')

    def test_partial_consumption(self):
        result = compare([row('A', 5), row('B', 5)], [row('A', 4)])
        self.assertEqual([r['remaining'] for r in result['rows']], [1, 5])

    def test_wrong_batch_cannot_hide_behind_total(self):
        result = compare([row('A', 5), row('B', 5)], [row('A', 10)])
        self.assertEqual(result['quantity_check'], 'review')
        self.assertEqual(result['rows'][0]['remaining'], -5)

    def test_repeated_batch_rows_sum_without_claiming_row_links(self):
        result = compare([row('A', 2), row('A', 3)], [row('A', 5)])
        self.assertEqual(result['rows'][0]['transferred'], 5)
        self.assertEqual(result['source_row_provenance'], 'not_verified')

    def test_missing_batch_and_non_integer_quantities_rejected(self):
        for bad in [row('', 2), row('A', -1), row('A', True), row('A', 1.5)]:
            with self.subTest(bad=bad), self.assertRaises(ValueError):
                compare([bad], [])


if __name__ == '__main__':
    unittest.main()

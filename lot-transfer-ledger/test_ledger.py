import unittest
from ledger import Ledger


class LedgerTests(unittest.TestCase):
    def setUp(self):
        self.l = Ledger()
        self.release = dict(id='E1', kind='release', lot='L1', good=8)
        self.l.apply(self.release, 0)
        self.reserve = dict(id='E2', kind='reserve', lot='L1', reservation='R1', quantity=8)

    def test_competing_reservations_cannot_reuse_good_pieces(self):
        self.l.apply(self.reserve, 1)
        with self.assertRaisesRegex(ValueError, 'insufficient'):
            self.l.apply(dict(id='E3', kind='reserve', lot='L1', reservation='R2', quantity=1), 2)
        self.assertEqual(self.l.available('L1'), 0)

    def test_stale_writer_reloads(self):
        self.l.apply(self.reserve, 1)
        with self.assertRaisesRegex(ValueError, 'stale'):
            self.l.apply(dict(id='E3', kind='reserve', lot='L1', reservation='R2', quantity=1), 1)

    def test_duplicate_and_conflicting_delivery(self):
        self.l.apply(self.reserve, 1)
        self.assertEqual(self.l.apply(self.reserve, 1), 'duplicate')
        with self.assertRaisesRegex(ValueError, 'conflicting'):
            self.l.apply(dict(self.reserve, quantity=7), 2)
        self.assertEqual(self.l.version, 2)

    def test_partial_finish_returns_unused_reservation(self):
        self.l.apply(self.reserve, 1)
        self.l.apply(dict(id='E3', kind='finish', reservation='R1', good=5, scrap=1), 2)
        self.assertEqual(self.l.available('L1'), 2)
        self.assertEqual(self.l.reservations['R1']['consumed'], 6)

    def test_upstream_correction_cannot_erase_commitments(self):
        self.l.apply(self.reserve, 1)
        before = self.l.snapshot()
        with self.assertRaisesRegex(ValueError, 'below committed'):
            self.l.apply(dict(id='E3', kind='release', lot='L1', good=7), 2)
        self.assertEqual(self.l.snapshot(), before)

    def test_cancel_only_before_finish(self):
        self.l.apply(self.reserve, 1)
        self.l.apply(dict(id='E3', kind='cancel', reservation='R1'), 2)
        self.assertEqual(self.l.available('L1'), 8)
        with self.assertRaisesRegex(ValueError, 'not active'):
            self.l.apply(dict(id='E4', kind='finish', reservation='R1', good=1, scrap=0), 3)

    def test_finished_work_cannot_be_cancelled_as_a_reservation(self):
        self.l.apply(self.reserve, 1)
        self.l.apply(dict(id='E3', kind='finish', reservation='R1', good=8, scrap=0), 2)
        with self.assertRaisesRegex(ValueError, 'not active'):
            self.l.apply(dict(id='E4', kind='cancel', reservation='R1'), 3)
        with self.assertRaisesRegex(ValueError, 'below committed'):
            self.l.apply(dict(id='E5', kind='release', lot='L1', good=0), 3)

    def test_finish_cannot_exceed_reservation(self):
        self.l.apply(self.reserve, 1)
        with self.assertRaisesRegex(ValueError, 'exceeds'):
            self.l.apply(dict(id='E3', kind='finish', reservation='R1', good=8, scrap=1), 2)
        self.assertEqual(self.l.version, 2)

    def test_lot_and_quantity_are_validated(self):
        for event in [dict(self.reserve, lot='missing'), dict(self.reserve, quantity=-1),
                      dict(self.reserve, quantity=True), dict(self.reserve, quantity=0)]:
            with self.assertRaises(ValueError):
                self.l.apply(event, 1)
        self.assertEqual(self.l.version, 1)


if __name__ == '__main__':
    unittest.main()

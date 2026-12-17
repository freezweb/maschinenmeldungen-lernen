import unittest
from experiment import fixture, unique, timestamp_only, explicit_links

class ExperimentTests(unittest.TestCase):
    def test_replay_and_missing(self):
        rows = [dict(kind='input', id='A', machine='M', time=1),
                dict(kind='input', id='B', machine='M', time=1),
                dict(kind='output', id='C', machine='M', time=2, inputs=['A','B','X'])]
        self.assertEqual(explicit_links(rows + [rows[0]]), {('A','C'), ('B','C')})
        self.assertEqual(len(timestamp_only(rows)), 1)

    def test_conflict(self):
        with self.assertRaises(ValueError):
            unique([dict(id='A', time=1), dict(id='A', time=2)])

    def test_sequential(self):
        rows, truth = fixture(100, 'sequential')
        self.assertEqual(timestamp_only(rows), truth)
        self.assertEqual(explicit_links(rows), truth)

    def test_overlap(self):
        rows, truth = fixture(100, 'overlap')
        self.assertEqual(explicit_links(rows), truth)
        self.assertNotEqual(timestamp_only(rows), truth)

if __name__ == '__main__':
    unittest.main()

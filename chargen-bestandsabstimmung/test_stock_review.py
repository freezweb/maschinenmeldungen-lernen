import json
import unittest
from pathlib import Path
from stock_review import review


class ReviewTests(unittest.TestCase):
    def test_sample(self):
        rows = json.loads(Path(__file__).with_name("sample.json").read_text(encoding="utf-8"))
        result = review(rows)
        self.assertEqual([r["row"] for r in result["review"]], [0, 4])
        self.assertEqual([r["row"] for r in result["unchanged"]], [2])
        self.assertEqual([r["row"] for r in result["candidate"]], [1, 3])

    def test_duplicate_identity_is_held(self):
        row = dict(item="A", warehouse="W", batch_tracked=False, current=1, target=0)
        self.assertEqual(len(review([row, row])["review"]), 2)

    def test_zero_is_not_missing(self):
        row = dict(item="A", warehouse="W", batch_tracked=True, current=4, target=0)
        self.assertEqual(len(review([row])["review"]), 1)
        row["target"] = None
        self.assertEqual(len(review([row])["review"]), 1)

    def test_invalid_input(self):
        with self.assertRaises(ValueError):
            review([{}] * 101)
        self.assertEqual(len(review([None])["review"]), 1)


if __name__ == "__main__":
    unittest.main()

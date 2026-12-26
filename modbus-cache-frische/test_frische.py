import unittest
from frische import apply_event, usable


class FreshnessTests(unittest.TestCase):
    def test_partial_round_does_not_refresh_other_point(self):
        cache = {}
        apply_event(cache, {"point": "B", "at_ms": 1000, "quality": "good", "value": 17})
        apply_event(cache, {"point": "A", "at_ms": 3000, "quality": "good", "value": 42})
        self.assertTrue(usable(cache["A"], 3000, 1000))
        self.assertFalse(usable(cache["B"], 3000, 1000))

    def test_timeout_preserves_value_but_invalidates_quality(self):
        cache = {}
        apply_event(cache, {"point": "B", "at_ms": 1000, "quality": "good", "value": 17})
        apply_event(cache, {"point": "B", "at_ms": 1100, "quality": "timeout"})
        self.assertEqual(cache["B"]["value"], 17)
        self.assertEqual(cache["B"]["last_good_ms"], 1000)
        self.assertFalse(usable(cache["B"], 1100, 1000))

    def test_late_result_cannot_overwrite_newer_result(self):
        cache = {}
        apply_event(cache, {"point": "A", "at_ms": 2000, "quality": "good", "value": 42})
        with self.assertRaises(ValueError):
            apply_event(cache, {"point": "A", "at_ms": 1000, "quality": "good", "value": 10})
        self.assertEqual(cache["A"]["value"], 42)

    def test_future_and_missing_values_are_not_fresh(self):
        self.assertFalse(usable({"quality": "good", "last_good_ms": 2000}, 1000, 1000))
        self.assertFalse(usable({"quality": "timeout", "last_good_ms": None}, 1000, 1000))

    def test_nonfinite_value_does_not_update_cache(self):
        cache = {}
        with self.assertRaises(ValueError):
            apply_event(cache, {"point": "A", "at_ms": 1000, "quality": "good", "value": float("nan")})
        self.assertEqual(cache, {})


if __name__ == "__main__":
    unittest.main()

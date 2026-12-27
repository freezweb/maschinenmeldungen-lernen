import unittest
from audit import audit, matches, validate


class FilterTests(unittest.TestCase):
    def test_levels(self):
        self.assertTrue(matches("machine/+/status", "machine//status"))
        self.assertTrue(matches("machine/#", "machine"))
        self.assertFalse(matches("machine/+", "machine"))
        self.assertFalse(matches("machine/+", "machine/a/b"))

    def test_system_topics(self):
        self.assertFalse(matches("#", "$SYS/status"))
        self.assertTrue(matches("$SYS/#", "$SYS/status"))
        self.assertTrue(matches("machine/+", "machine/$status"))

    def test_invalid(self):
        for value in ("a/#/b", "a+", "a/##", "", "$share/group/a/#"):
            with self.subTest(value=value), self.assertRaises(ValueError):
                validate(value, True)
        for value in ("a/+", "a/#", "", "a\x00b"):
            with self.subTest(value=value), self.assertRaises(ValueError):
                validate(value)

    def test_inventory(self):
        self.assertEqual(audit(["machine/#", "machine/+/status", "$SYS/#"],
                               ["machine/a/status", "$SYS/ready"]),
                         [{"filter_indices": [0, 1], "topic": "machine/a/status"}])
        self.assertEqual(audit(["a/#", "a/+"], ["b"]), [])


if __name__ == "__main__":
    unittest.main()

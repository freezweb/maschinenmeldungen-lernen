import csv
import unittest
from pathlib import Path
from pruefung import dekodiere, offset, pruefe


class RegisterVorpruefung(unittest.TestCase):
    def setUp(self):
        with Path(__file__).with_name("beispiel.csv").open(newline="", encoding="utf-8") as f:
            self.rows = list(csv.DictReader(f))

    def test_example(self):
        self.assertEqual([r["status"] for r in pruefe(self.rows)], ["referenz_passt"] * 3)

    def test_address_explicit(self):
        self.assertEqual(offset("03", "reference5", "40001"), 0)
        self.assertEqual(offset("03", "offset0", "40001"), 40001)
        self.assertEqual(offset("04", "reference5", "30001"), 0)
        for args in [("04", "reference5", "40001"), ("03", "", "40001"),
                     ("03", "offset0", "65536"), ("06", "offset0", "0")]:
            with self.assertRaises(ValueError):
                offset(*args)

    def test_byte_orders_and_signed(self):
        for raw, order in [("41a0 0000", "ABCD"), ("a041 0000", "BADC"),
                           ("0000 41a0", "CDAB"), ("0000 a041", "DCBA")]:
            self.assertEqual(dekodiere(raw, "f32", order), 20)
        self.assertEqual(dekodiere("ff9c", "i16", "AB"), -100)

    def test_overlap_and_separate_function(self):
        row = dict(self.rows[1], tag="other", address="1")
        self.assertIn("überlappt", pruefe(self.rows + [row])[-1]["hinweise"][0])
        row["function"] = "04"
        self.assertNotIn("überlappt", str(pruefe(self.rows + [row])[-1]["hinweise"]))

    def test_missing_and_mismatch(self):
        for changes in [{"reference": ""}, {"reference": "999"}, {"tolerance": "-1"},
                        {"scale": "nan"}, {"order": "AB"}, {"address": "65535",
                        "address_format": "offset0"}, {"raw_hex": "zzzz 0000"}]:
            row = dict(self.rows[0], **changes)
            self.assertTrue(pruefe([row])[0]["hinweise"])

    def test_duplicate_tag(self):
        result = pruefe([self.rows[1], dict(self.rows[1], address="10")])
        self.assertIn("Tag doppelt", str(result[-1]["hinweise"]))


if __name__ == "__main__":
    unittest.main()

import csv
import hashlib
import io
import json
import os
import sys
import unittest
from pathlib import Path

from convert import FIELDS, convert, load

HERE = Path(__file__).parent


def example():
    with (HERE / "beispiel.csv").open(encoding="utf-8", newline="") as stream:
        return load(stream)


class ConversionTests(unittest.TestCase):
    def test_links_hash_exact_bytes(self):
        events = example()
        records = convert(dict(reversed(list(events.items()))))
        ship, receive = json.loads(records["S1"]), json.loads(records["R1"])
        self.assertEqual(ship["shipComponentEventLink"]["resourceHash"],
                         hashlib.sha256(records["M1"]).hexdigest().upper())
        self.assertEqual(receive["receiveEventLink"]["resourceHash"],
                         hashlib.sha256(records["S1"]).hexdigest().upper())
        self.assertEqual(records, convert(events))

    def test_wrong_recipient_is_rejected(self):
        events = example()
        events["R1"][0]["organization_id"] = "WERK-C"
        with self.assertRaises(ValueError):
            convert(events)

    def test_missing_and_reused_predecessor_are_rejected(self):
        events = example()
        events["S1"][0]["previous_event_id"] = "MISSING"
        with self.assertRaises(ValueError):
            convert(events)
        events = example()
        events["S2"] = (dict(events["S1"][0], event_id="S2"), *events["S1"][1:])
        with self.assertRaises(ValueError):
            convert(events)

    def test_invalid_time_and_duplicate_id_are_rejected(self):
        sample = (HERE / "beispiel.csv").read_text(encoding="utf-8")
        for invalid in (sample.replace("08:00:00+01:00", "08:00:00"),
                        sample + sample.splitlines()[1] + "\n"):
            with self.assertRaises(ValueError):
                load(io.StringIO(invalid))

    @unittest.skipUnless(os.environ.get("NIST_REFERENCE_CODE"), "NIST reference checkout not supplied")
    def test_reference_model_serialization(self):
        sys.path.insert(0, os.environ["NIST_REFERENCE_CODE"])
        from ecosystem.ecosystem_models import TraceabilityRecord
        for data in convert(example()).values():
            model = TraceabilityRecord.validate_based_on_event_type(data)
            self.assertEqual(model.model_dump_json(indent=2, by_alias=True).encode("utf-8"), data)


if __name__ == "__main__":
    unittest.main()

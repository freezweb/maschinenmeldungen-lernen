import json
import unittest
from pathlib import Path

from pruefung import genealogy


def demo():
    return json.loads(Path(__file__).with_name("demo.json").read_text(encoding="utf-8"))


class GenealogyTests(unittest.TestCase):
    def test_unit_specific_mapping(self):
        result = genealogy(demo())
        self.assertEqual([x["component"] for x in result["current"]], ["S-103", "S-102"])
        self.assertEqual(result["history"][0]["component"], "S-101")

    def test_repeated_delivery_is_idempotent(self):
        events = demo()
        self.assertEqual(genealogy(events + [events[0]]), genealogy(events))

    def test_conflicting_id_rejected(self):
        events = demo()
        with self.assertRaises(ValueError):
            genealogy(events + [dict(events[0], component="S-999")])

    def test_out_of_order_delivery(self):
        events = demo()
        self.assertEqual(genealogy(events[::-1]), genealogy(events))

    def test_wrong_removed_component_rejected(self):
        events = demo()
        events[2]["previous"] = "S-102"
        with self.assertRaises(ValueError):
            genealogy(events)

    def test_component_cannot_be_in_two_units(self):
        events = demo()
        events[1]["component"] = "S-101"
        with self.assertRaises(ValueError):
            genealogy(events)

    def test_sequence_collision_rejected(self):
        events = demo()
        events[1]["sequence"] = 1
        with self.assertRaises(ValueError):
            genealogy(events)

    def test_missing_installation_rejected(self):
        with self.assertRaises(ValueError):
            genealogy(demo()[2:])

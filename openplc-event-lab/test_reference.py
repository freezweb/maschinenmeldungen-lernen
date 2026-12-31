"""Offline cross-check of the ST fixtures using an independent dictionary model."""
import re
import unittest
from pathlib import Path

SOURCE = Path(__file__).with_name("EventLab.st").read_text(encoding="utf-8")


def fixture(name):
    match = re.search(
        rf"\b{name}\s*:\s*ARRAY\s*\[1\.\.(\d+)\]\s*OF INT\s*:=\s*\[([\d, ]+)\]",
        SOURCE,
    )
    if match is None:
        raise ValueError(f"Missing fixture: {name}")
    values = tuple(int(value) for value in match[2].split(","))
    if len(values) != int(match[1]):
        raise ValueError(f"Fixture length differs from its declaration: {name}")
    return values


def classify(events, capacity):
    ledger = {}
    outcomes = []
    for boot, counter, batch in events:
        key = (boot, counter)
        if key in ledger:
            outcomes.append(2 if ledger[key] == batch else 3)
        elif len(ledger) == capacity:
            outcomes.append(4)
        else:
            ledger[key] = batch
            outcomes.append(1)
    return outcomes, ledger


class EventLabTests(unittest.TestCase):
    def test_st_fixtures_match_reference_and_expected_ledger(self):
        rows = zip(fixture("Boot"), fixture("Counter"), fixture("Batch"), strict=True)
        outcomes, ledger = classify(rows, capacity=3)
        self.assertEqual(tuple(outcomes), fixture("Expected"))
        self.assertEqual(tuple(outcomes), (1, 2, 3, 1, 1, 2, 4))
        self.assertEqual(ledger, {(1, 42): 101, (2, 42): 202, (1, 43): 101})

    def test_full_ledger_still_recognizes_known_keys(self):
        outcomes, ledger = classify(
            [(8, 1, 101), (9, 1, 202), (8, 1, 999), (8, 1, 101)], capacity=1
        )
        self.assertEqual(outcomes, [1, 4, 3, 2])
        self.assertEqual(ledger, {(8, 1): 101})


if __name__ == "__main__":
    unittest.main(verbosity=2)

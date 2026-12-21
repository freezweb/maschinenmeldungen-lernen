import subprocess
import sys
import tempfile
import unittest
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

from handoff import Handoff, Target, event_key


def event(**changes):
    return dict(dict(source="M1", event_id="E7", order="A10", quantity=12,
                     version=1), **changes)


class SpoolTests(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.addCleanup(self.tmp.cleanup)
        self.root = Path(self.tmp.name)
        self.handoff = Handoff(self.root / "adapter")
        self.target = Target(self.root / "target")

    def test_concurrent_repeats_keep_one_intake(self):
        with ThreadPoolExecutor(max_workers=8) as pool:
            results = list(pool.map(self.handoff.admit, [event()] * 24))
        self.assertEqual(set(results), {"accepted_or_duplicate"})
        self.assertEqual(len(list((self.root / "adapter/intake").glob("*.json"))), 1)

    def test_conflict_preserves_first_event(self):
        self.handoff.admit(event())
        self.assertEqual(self.handoff.admit(event(quantity=14)), "conflict")
        self.assertEqual(self.handoff.admit(event()), "accepted_or_duplicate")

    def test_restart_before_send(self):
        self.handoff.admit(event())
        restarted = Handoff(self.root / "adapter")
        self.assertEqual(restarted.reconcile(event(), self.target),
                         "pending_no_target_receipt")

    def test_target_accept_then_process_exit(self):
        self.handoff.admit(event())
        code = ("import os,sys; from handoff "
                "import Target; Target(sys.argv[1]).accept("
                "{'source':'M1','event_id':'E7','order':'A10','quantity':12,"
                "'version':1}); os._exit(17)")
        result = subprocess.run([sys.executable, "-c", code, str(self.root / "target")],
                                cwd=Path(__file__).parent, check=False)
        self.assertEqual(result.returncode, 17)
        restarted = Handoff(self.root / "adapter")
        self.assertEqual(restarted.reconcile(event(), self.target), "confirmed")
        self.assertEqual(restarted.reconcile(event(), self.target), "confirmed")
        self.assertEqual(len(list((self.root / "target").glob("*.json"))), 1)

    def test_unknown_lookup_never_sends(self):
        self.handoff.admit(event())
        self.target.accept(event())
        self.assertEqual(self.handoff.reconcile(event(), self.target, lookup_available=False),
                         "pending_unknown")
        self.assertFalse((self.root / "adapter/receipts").exists())

    def test_target_conflict_requires_review(self):
        self.handoff.admit(event())
        self.target.accept(event(quantity=14))
        self.assertEqual(self.handoff.reconcile(event(), self.target), "review_target_conflict")
        self.assertFalse((self.root / "adapter/receipts").exists())

    def test_source_and_correction_identity(self):
        self.assertNotEqual(event_key(event()), event_key(event(source="M2")))
        self.assertNotEqual(event_key(event()), event_key(event(event_id="E8")))
        self.handoff.admit(event())
        self.assertEqual(self.handoff.reconcile(event(event_id="E8"), self.target), "review_intake")

    def test_invalid_values_rejected(self):
        for change in ({"quantity": True}, {"quantity": 0}, {"version": 2},
                       {"order": ""}, {"unexpected": "value"}):
            with self.assertRaises(ValueError):
                self.handoff.admit(event(**change))


if __name__ == "__main__":
    unittest.main()

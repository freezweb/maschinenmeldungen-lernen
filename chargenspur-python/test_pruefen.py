import tempfile
import unittest
from pathlib import Path

from pruefen import auswerten


class ChargenspurTest(unittest.TestCase):
    def test_beispiel(self):
        result = auswerten(Path(__file__).with_name("ereignisse.csv"))
        self.assertEqual(result["r2_moeglicherweise_betroffene_lieferungen"], ["L1"])
        self.assertEqual(result["restbestand_kg"], {"M": 24})

    def test_abgang_ohne_bestand(self):
        with tempfile.TemporaryDirectory() as verzeichnis:
            pfad = Path(verzeichnis) / "daten.csv"
            pfad.write_text("ereignis,art,quelle,ziel,kg\nE1,lieferung,M,L1,1\n", encoding="utf-8")
            with self.assertRaises(ValueError):
                auswerten(pfad)

    def test_negative_menge(self):
        with tempfile.TemporaryDirectory() as verzeichnis:
            pfad = Path(verzeichnis) / "daten.csv"
            pfad.write_text("ereignis,art,quelle,ziel,kg\nE1,zugang,extern,R1,-1\n", encoding="utf-8")
            with self.assertRaises(ValueError):
                auswerten(pfad)

    def test_identische_ereigniszeile_wird_abgewiesen(self):
        with tempfile.TemporaryDirectory() as verzeichnis:
            pfad = Path(verzeichnis) / "daten.csv"
            pfad.write_text(
                "ereignis,art,quelle,ziel,kg\n"
                "E1,zugang,extern,R1,100\n"
                "E2,transfer,R1,A,20\n"
                "E2,transfer,R1,A,20\n", encoding="utf-8")
            with self.assertRaisesRegex(ValueError, "Doppelte Ereigniszeile"):
                auswerten(pfad)


if __name__ == "__main__":
    unittest.main()

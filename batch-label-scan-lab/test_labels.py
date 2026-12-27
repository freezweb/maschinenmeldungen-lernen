import unittest
import xml.etree.ElementTree as ET
from make_labels import barcode, PATTERNS, LABELS, render


class LabelTests(unittest.TestCase):
    def test_patterns_have_three_wide_elements(self):
        for pattern in PATTERNS.values():
            self.assertEqual(pattern.bit_count(), 3)

    def test_svg_quiet_zones_and_bar_count(self):
        for label, _, _ in LABELS:
            svg = ET.fromstring(barcode(label))
            rects = list(svg)
            self.assertEqual(len(rects), 1 + 5 * (len(label) + 2))
            self.assertEqual(rects[1].attrib['x'], '12')
            last = rects[-1].attrib
            width = int(svg.attrib['viewBox'].split()[2])
            self.assertEqual(width - int(last['x']) - int(last['width']), 12)

    def test_printable_page_contains_all_labels_and_offline_ledger(self):
        page = render()
        for label, _, _ in LABELS:
            self.assertIn(f'<span>{label}</span>', page)
        self.assertIn('@media print', page)
        self.assertNotIn('<script src=', page)
        self.assertIn('BatchLedger', page)


if __name__ == '__main__':
    unittest.main()

import unittest
import replay as module

class ReplayTests(unittest.TestCase):
    def test_reference_scenario(self):
        r=module.experiment()
        self.assertEqual(r['deliveries'],400)
        self.assertEqual(r['results']['keyed']['absolute_quantity_error'],0)
        self.assertEqual(r['results']['keyed']['quarantined'],40)

    def test_late_retry_and_distinct_close_events(self):
        events=[(0,'A','A:1',3),(2,'A','A:2',4),(12,'A','A:1',3)]
        self.assertEqual(module.process(events,'keyed')[0]['A'],7)
        self.assertEqual(module.process(events,'window')[0]['A'],6)
        self.assertEqual(module.process(events,'append')[0]['A'],10)

    def test_conflict_and_missing_identity(self):
        events=[(0,'A','A:1',3),(1,'A','A:1',9),(2,'A',None,8)]
        totals,accepted,quarantined=module.process(events,'keyed')
        self.assertEqual((totals['A'],accepted,quarantined),(3,1,2))

    def test_multiple_synthetic_populations(self):
        for seed in range(25):
            canonical,events=module.scenario(seed,orders=12)
            expected={}
            for order,quantity in canonical.values():expected[order]=expected.get(order,0)+quantity
            totals,accepted,conflicts=module.process(events,'keyed')
            self.assertEqual(dict(totals),expected)
            self.assertEqual((accepted,conflicts),(36,12))

if __name__=='__main__':unittest.main()

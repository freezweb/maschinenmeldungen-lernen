import unittest
from check import crc16, frame, validate


class TestFrames(unittest.TestCase):
    def setUp(self):
        self.req = bytes.fromhex('010300000002c40b')
        self.res = frame(bytes.fromhex('010304000a0014'))

    def test_reference(self):
        self.assertEqual(crc16(b'123456789'), 0x4B37)
        self.assertEqual(frame(bytes.fromhex('010300000002')), self.req)

    def test_values(self):
        self.assertEqual(validate(self.req, self.res)['registers'], [10, 20])

    def test_crc(self):
        with self.assertRaises(ValueError):
            validate(self.req, self.res[:-1] + bytes([self.res[-1] ^ 1]))

    def test_unit(self):
        with self.assertRaises(ValueError):
            validate(self.req, frame(bytes.fromhex('020304000a0014')))

    def test_count(self):
        with self.assertRaises(ValueError):
            validate(self.req, frame(bytes.fromhex('010302000a')))

    def test_exception(self):
        self.assertEqual(validate(self.req, frame(bytes.fromhex('018302')))['exception_code'], 2)

    def test_function(self):
        with self.assertRaises(ValueError):
            validate(self.req, frame(bytes.fromhex('010404000a0014')))


if __name__ == '__main__':
    unittest.main()

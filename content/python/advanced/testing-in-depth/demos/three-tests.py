import io
import unittest


def fee(minutes):
    if minutes < 0:
        raise ValueError("minutes cannot be negative")
    if minutes <= 30:
        return 0
    if minutes <= 90:
        return 100 + 10 * (minutes - 30)
    return 700 + 5 * (minutes - 100)


class FeeTest(unittest.TestCase):
    def test_free(self):
        self.assertEqual(fee(10), 0)

    def test_first_paid_minute(self):
        self.assertEqual(fee(31), 110)

    def test_one_hour(self):
        self.assertEqual(fee(60), 400)


suite = unittest.defaultTestLoader.loadTestsFromTestCase(FeeTest)
result = unittest.TextTestRunner(stream=io.StringIO()).run(suite)
print("tests run:", result.testsRun, "failures:", len(result.failures))
print("90 minutes:", fee(90))
print("91 minutes:", fee(91))

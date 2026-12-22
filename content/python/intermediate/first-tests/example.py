import io
import unittest


def fee(minutes: int) -> int:
    if minutes < 0:
        raise ValueError("minutes cannot be negative")
    if minutes <= 30:
        return 0
    return min(500, 100 + 10 * (minutes - 30))


class FeeTest(unittest.TestCase):
    def test_short_trip_is_free(self):
        self.assertEqual(fee(30), 0)

    def test_first_minute_over_costs_110(self):
        self.assertEqual(fee(31), 110)

    def test_long_trip_has_a_top_price(self):
        self.assertEqual(fee(600), 500)

    def test_negative_minutes_are_refused(self):
        with self.assertRaises(ValueError):
            fee(-1)


suite = unittest.defaultTestLoader.loadTestsFromTestCase(FeeTest)
result = unittest.TextTestRunner(stream=io.StringIO()).run(suite)
print("tests run:", result.testsRun)
print("failures:", len(result.failures))
print("errors:", len(result.errors))

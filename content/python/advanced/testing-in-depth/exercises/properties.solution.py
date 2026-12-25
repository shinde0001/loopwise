import io
import unittest


def fee_a(minutes):
    if minutes <= 30:
        return 0
    if minutes <= 90:
        return 100 + 10 * (minutes - 30)
    return 700 + 5 * (minutes - 90)


def fee_b(minutes):
    if minutes <= 30:
        return 0
    if minutes <= 90:
        return 100 + 10 * (minutes - 30)
    return 700 + 5 * (minutes - 100)


def fee_c(minutes):
    if minutes <= 29:
        return 0
    if minutes <= 90:
        return 100 + 10 * (minutes - 30)
    return 700 + 5 * (minutes - 90)


def fee_d(minutes):
    if minutes <= 30:
        return 0
    if minutes <= 90:
        return 100 + 10 * (minutes - 30)
    return 1700 + 5 * (minutes - 90)


fee = {"a": fee_a, "b": fee_b, "c": fee_c, "d": fee_d}[input()]


class FeeProperties(unittest.TestCase):
    def test_first_half_hour_is_free(self):
        for minutes in range(31):
            self.assertEqual(fee(minutes), 0)

    def test_longer_never_cheaper(self):
        for minutes in range(2000):
            self.assertLessEqual(fee(minutes), fee(minutes + 1))

    def test_one_minute_costs_at_most_110(self):
        for minutes in range(2000):
            self.assertLessEqual(fee(minutes + 1) - fee(minutes), 110)


suite = unittest.defaultTestLoader.loadTestsFromTestCase(FeeProperties)
result = unittest.TextTestRunner(stream=io.StringIO()).run(suite)
print("tests ok" if result.wasSuccessful() else "tests failed")

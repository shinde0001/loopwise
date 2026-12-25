import io
import unittest


def fee_a(minutes):
    if minutes < 0:
        raise ValueError("minutes cannot be negative")
    if minutes <= 30:
        return 0
    if minutes <= 90:
        return 100 + 10 * (minutes - 30)
    return 700 + 5 * (minutes - 90)


def fee_b(minutes):
    if minutes < 0:
        raise ValueError("minutes cannot be negative")
    if minutes < 30:
        return 0
    if minutes <= 90:
        return 100 + 10 * (minutes - 30)
    return 700 + 5 * (minutes - 90)


def fee_c(minutes):
    if minutes < 0:
        raise ValueError("minutes cannot be negative")
    if minutes <= 30:
        return 0
    if minutes <= 90:
        return 100 + 10 * (minutes - 30)
    return 700 + 5 * (minutes - 91)


def fee_d(minutes):
    if minutes <= 30:
        return 0
    if minutes <= 90:
        return 100 + 10 * (minutes - 30)
    return 700 + 5 * (minutes - 90)


fee = {"a": fee_a, "b": fee_b, "c": fee_c, "d": fee_d}[input()]


class FeeTest(unittest.TestCase):
    def test_table(self):
        for minutes, expected in [(0, 0), (60, 400)]:
            self.assertEqual(fee(minutes), expected)


suite = unittest.defaultTestLoader.loadTestsFromTestCase(FeeTest)
result = unittest.TextTestRunner(stream=io.StringIO()).run(suite)
print("tests ok" if result.wasSuccessful() else "tests failed")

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
        table = [(0, 0), (30, 0), (31, 110), (60, 400), (90, 700), (91, 705), (200, 1250)]
        for minutes, expected in table:
            with self.subTest(minutes=minutes):
                self.assertEqual(fee(minutes), expected)

    def test_negative(self):
        with self.assertRaises(ValueError):
            fee(-1)


suite = unittest.defaultTestLoader.loadTestsFromTestCase(FeeTest)
result = unittest.TextTestRunner(stream=io.StringIO()).run(suite)
print("tests ok" if result.wasSuccessful() else "tests failed")

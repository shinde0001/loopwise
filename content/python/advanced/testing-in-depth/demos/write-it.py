import io
import unittest


def fee(minutes):
    if minutes < 0:
        raise ValueError("minutes cannot be negative")
    if minutes <= 30:
        return 0
    if minutes <= 90:
        return 100 + 10 * (minutes - 30)
    return 700 + 5 * (minutes - 90)


class FeeProperties(unittest.TestCase):
    def test_first_half_hour_is_free(self):
        for minutes in range(31):
            self.assertEqual(fee(minutes), 0, f"{minutes} minutes")

    def test_longer_never_cheaper(self):
        for minutes in range(2000):
            self.assertLessEqual(fee(minutes), fee(minutes + 1), f"after {minutes} minutes")

    def test_negative_is_refused(self):
        for minutes in range(-100, 0):
            with self.assertRaises(ValueError):
                fee(minutes)


suite = unittest.defaultTestLoader.loadTestsFromTestCase(FeeProperties)
result = unittest.TextTestRunner(stream=io.StringIO()).run(suite)
print("tests run:", result.testsRun)
print("all passed:", result.wasSuccessful())

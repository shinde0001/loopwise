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
    def test_examples(self):
        for minutes, expected in [(0, 0), (31, 110), (60, 400)]:
            with self.subTest(minutes=minutes):
                self.assertEqual(fee(minutes), expected)

    def test_longer_never_cheaper(self):
        for minutes in range(1000):
            self.assertLessEqual(fee(minutes), fee(minutes + 1), f"after {minutes} minutes")


suite = unittest.defaultTestLoader.loadTestsFromTestCase(FeeTest)
result = unittest.TextTestRunner(stream=io.StringIO()).run(suite)
print("tests run:", result.testsRun)
for test, report in result.failures:
    print("failed:", test.id().split(".")[-1])
    print(report.splitlines()[-1])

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


class EdgeTest(unittest.TestCase):
    def test_edges(self):
        table = [(0, 0), (30, 0), (31, 110), (90, 700), (91, 705), (200, 1250)]
        for minutes, expected in table:
            with self.subTest(minutes=minutes):
                self.assertEqual(fee(minutes), expected)

    def test_negative(self):
        with self.assertRaises(ValueError):
            fee(-1)


suite = unittest.defaultTestLoader.loadTestsFromTestCase(EdgeTest)
result = unittest.TextTestRunner(stream=io.StringIO()).run(suite)
print("failures:", len(result.failures))
for test, report in result.failures:
    print(test.id().split(".")[-1])

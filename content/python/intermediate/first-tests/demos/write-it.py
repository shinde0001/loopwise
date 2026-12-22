import io
import unittest


def initials(name: str) -> str:
    return "".join(part[0].upper() for part in name.split())


class InitialsTest(unittest.TestCase):
    def test_two_words(self):
        self.assertEqual(initials("mira sol"), "MS")

    def test_empty_name(self):
        self.assertEqual(initials(""), "")

    def test_extra_spaces(self):
        self.assertEqual(initials("  jo   park "), "JP")


suite = unittest.defaultTestLoader.loadTestsFromTestCase(InitialsTest)
result = unittest.TextTestRunner(stream=io.StringIO()).run(suite)
print(result.testsRun, "tests,", len(result.failures) + len(result.errors), "problems")
for test, report in result.failures + result.errors:
    print(test.id().split(".")[-1])
    print(report.strip().splitlines()[-1])

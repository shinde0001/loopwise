import io
import unittest


def clean_name(text):
    return " ".join(text.split()).title()


def clean_upper(text):
    return " ".join(text.split()).upper()


def clean_no_strip(text):
    return text.title()


def clean_one_word(text):
    return text.strip().capitalize()


versions = {"a": clean_name, "b": clean_upper, "c": clean_no_strip, "d": clean_one_word}
clean = versions[input()]


class CleanTest(unittest.TestCase):
    def test_one_word(self):
        self.assertEqual(clean("park"), "Park")


suite = unittest.defaultTestLoader.loadTestsFromTestCase(CleanTest)
result = unittest.TextTestRunner(stream=io.StringIO()).run(suite)
print("tests ok" if result.wasSuccessful() else "tests failed")

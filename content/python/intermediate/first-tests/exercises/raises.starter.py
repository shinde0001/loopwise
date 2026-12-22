import io
import unittest


def book_good(free, wanted):
    if wanted < 1:
        raise ValueError("wanted must be at least 1")
    if wanted > free:
        raise ValueError("not enough bikes")
    return free - wanted


def book_silent(free, wanted):
    return max(0, free - wanted)


def book_zero(free, wanted):
    if wanted > free:
        raise ValueError("not enough bikes")
    return free - wanted


def book_strict(free, wanted):
    if wanted < 1 or wanted >= free:
        raise ValueError("cannot book")
    return free - wanted


versions = {"a": book_good, "b": book_silent, "c": book_zero, "d": book_strict}
book = versions[input()]


class BookTest(unittest.TestCase):
    def test_normal_booking(self):
        self.assertEqual(book(5, 2), 3)


suite = unittest.defaultTestLoader.loadTestsFromTestCase(BookTest)
result = unittest.TextTestRunner(stream=io.StringIO()).run(suite)
print("tests ok" if result.wasSuccessful() else "tests failed")

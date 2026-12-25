# file: main.py
import io
import unittest

from fees import fee
from rentals import rent
from storage import MemoryStore


class RentTest(unittest.TestCase):
    def test_fee_needs_no_database(self):
        self.assertEqual(fee(45), 250)

    def test_last_bike(self):
        store = MemoryStore({"Park": 1})
        self.assertEqual(rent(store, "Park", 10), "bike from Park, 0 cents")
        self.assertEqual(rent(store, "Park", 10), "no bike at Park")


suite = unittest.defaultTestLoader.loadTestsFromTestCase(RentTest)
result = unittest.TextTestRunner(stream=io.StringIO()).run(suite)
print("tests run:", result.testsRun, "passed:", result.wasSuccessful())
# file: fees.py
def fee(minutes):
    if minutes <= 30:
        return 0
    return 100 + 10 * (minutes - 30)
# file: rentals.py
from fees import fee


def rent(store, station, minutes):
    if store.free_bikes(station) == 0:
        return f"no bike at {station}"
    store.take_bike(station)
    return f"bike from {station}, {fee(minutes)} cents"
# file: storage.py
class MemoryStore:
    def __init__(self, bikes):
        self.bikes = dict(bikes)

    def free_bikes(self, station):
        return self.bikes.get(station, 0)

    def take_bike(self, station):
        self.bikes[station] -= 1

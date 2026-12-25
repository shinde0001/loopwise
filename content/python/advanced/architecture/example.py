# file: main.py
from rentals import rent
from storage import MemoryStore

store = MemoryStore({"Park": 2})
print(rent(store, "Park", 45))
print(rent(store, "Park", 10))
print(rent(store, "Park", 20))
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

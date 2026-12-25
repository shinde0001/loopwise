# file: main.py
from rentals import rent
from storage import MemoryStore

store = MemoryStore({"Park": 1, "Harbour": 0})
while True:
    words = input().split()
    if words[0] == "end":
        break
    command, station = words
    if command == "rent":
        print(rent(store, station))
    else:
        print("unknown command")
# file: rentals.py
def rent(store, station):
    if store.free_bikes(station) == 0:
        return f"no bike at {station}"
    store.take_bike(station)
    return f"bike from {station}"
# file: storage.py
class MemoryStore:
    def __init__(self, bikes):
        self.bikes = dict(bikes)

    def free_bikes(self, station):
        return self.bikes.get(station, 0)

    def take_bike(self, station):
        self.bikes[station] -= 1

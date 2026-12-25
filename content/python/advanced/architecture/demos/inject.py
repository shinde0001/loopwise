import sqlite3


class MemoryStore:
    def __init__(self, bikes):
        self.bikes = dict(bikes)

    def free_bikes(self, station):
        return self.bikes.get(station, 0)

    def take_bike(self, station):
        self.bikes[station] -= 1


class SqliteStore:
    def __init__(self, bikes):
        self.db = sqlite3.connect(":memory:")
        self.db.execute("CREATE TABLE bikes (station TEXT, free INTEGER)")
        self.db.executemany("INSERT INTO bikes VALUES (?, ?)", bikes.items())

    def free_bikes(self, station):
        row = self.db.execute("SELECT free FROM bikes WHERE station = ?", (station,)).fetchone()
        return row[0] if row else 0

    def take_bike(self, station):
        self.db.execute("UPDATE bikes SET free = free - 1 WHERE station = ?", (station,))


def rent(store, station):
    if store.free_bikes(station) == 0:
        return f"no bike at {station}"
    store.take_bike(station)
    return f"bike from {station}"


for store in [MemoryStore({"Park": 1}), SqliteStore({"Park": 1})]:
    print(type(store).__name__, rent(store, "Park"), "/", rent(store, "Park"))

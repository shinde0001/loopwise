class Station:
    def __init__(self, docks):
        self.docks = docks
        self._bikes = []

    def dock(self, number):
        if len(self._bikes) >= self.docks:
            raise ValueError("station full")
        self._bikes.append(number)

    def count(self):
        return len(self._bikes)


station = Station(2)
station.dock(7)
station.dock(8)
print(station.count())
station.dock(9)

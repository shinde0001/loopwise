class Station:
    def __init__(self, docks):
        self.docks = docks
        self._bikes = []

    def dock(self, number):
        if number in self._bikes:
            print(f"{number} already here")
        elif len(self._bikes) >= self.docks:
            print(f"{number} no free dock")
        else:
            self._bikes.append(number)

    def release(self, number):
        if number in self._bikes:
            self._bikes.remove(number)
        else:
            print(f"{number} not here")

    def listing(self):
        return " ".join(self._bikes)


station = Station(int(input()))
count = int(input())
for i in range(count):
    word, number = input().split()
    if word == "dock":
        station.dock(number)
    else:
        station.release(number)
print(station.listing())

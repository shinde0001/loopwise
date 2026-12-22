class Station:
    def __init__(self, name, places):
        self.name = name
        self.places = places
        self.bikes = []


stations = {}
for i in range(int(input())):
    name, places, *numbers = input().split()
    station = Station(name, int(places))
    station.bikes = numbers
    stations[name] = station

for i in range(int(input())):
    number, start, goal = input().split()
    stations[start].bikes.remove(number)
    stations[goal].bikes.append(number)

for station in stations.values():
    print(station.name, *station.bikes)

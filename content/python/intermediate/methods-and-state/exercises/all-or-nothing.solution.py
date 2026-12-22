class Station:
    def __init__(self, name, places):
        self.name = name
        self.places = places
        self.bikes = []

    def move_to(self, other, number):
        if number not in self.bikes:
            raise ValueError(f"{number} is not at {self.name}")
        if other is self:
            return
        if len(other.bikes) >= other.places:
            raise ValueError(f"{other.name} is full")
        self.bikes.remove(number)
        other.bikes.append(number)


stations = {}
for i in range(int(input())):
    name, places, *numbers = input().split()
    station = Station(name, int(places))
    station.bikes = numbers
    stations[name] = station

for i in range(int(input())):
    number, start, goal = input().split()
    try:
        stations[start].move_to(stations[goal], number)
    except ValueError as error:
        print(error)

for station in stations.values():
    print(station.name, *station.bikes)

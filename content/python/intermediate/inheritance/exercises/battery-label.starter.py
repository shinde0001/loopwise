class Bike:
    def __init__(self, number, station):
        self.number = number
        self.station = station

    def describe(self):
        return f"{self.number} at {self.station}"


class ElectricBike(Bike):
    def __init__(self, number, station, battery):
        self.battery = battery


count = int(input())
for i in range(count):
    number, station, battery = input().split(";")
    if battery == "-":
        bike = Bike(number, station)
    else:
        bike = ElectricBike(number, station, int(battery))
    print(bike.describe())

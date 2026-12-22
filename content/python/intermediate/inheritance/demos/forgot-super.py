class Bike:
    def __init__(self, number):
        self.number = number


class ElectricBike(Bike):
    def __init__(self, number, battery):
        self.battery = battery


bike = ElectricBike(21, 80)
print(bike.battery)
print(bike.number)

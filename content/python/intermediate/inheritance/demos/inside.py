class Bike:
    def __init__(self, number):
        self.number = number


class ElectricBike(Bike):
    def __init__(self, number, battery):
        super().__init__(number)
        self.battery = battery


bike = ElectricBike(21, 80)
print(bike.number, bike.battery)

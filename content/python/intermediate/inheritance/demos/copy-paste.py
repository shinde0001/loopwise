class Bike:
    def __init__(self, number):
        self.number = number

    def label(self):
        return f"Bike {self.number}"


class ElectricBike:
    def __init__(self, number, battery):
        self.number = number
        self.battery = battery

    def label(self):
        return f"Bik {self.number}"


print(Bike(7).label())
print(ElectricBike(21, 80).label())

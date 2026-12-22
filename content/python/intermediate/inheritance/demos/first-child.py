class Bike:
    def __init__(self, number):
        self.number = number

    def label(self):
        return f"Bike {self.number}"


class ElectricBike(Bike):
    pass


bike = ElectricBike(21)
print(bike.label())
print(isinstance(bike, ElectricBike), isinstance(bike, Bike))
print(isinstance(Bike(7), ElectricBike))

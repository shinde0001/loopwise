class Bike:
    def __init__(self, number):
        self.number = number

    def kind(self):
        return "bike"

    def label(self):
        return f"{self.kind()} {self.number}"


class ElectricBike(Bike):
    def kind(self):
        return "e-bike"


print(Bike(7).label())
print(ElectricBike(21).label())

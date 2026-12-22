class Bike:
    def __init__(self, number):
        self.number = number

    def __eq__(self, other):
        return self.number == other.number


bikes = [Bike(12), Bike(7)]
wanted = Bike(7)
found = wanted in bikes
print(found)

class Bike:
    def __init__(self, number):
        self.number = number


bikes = [Bike(7), Bike(12)]
print(Bike(7) == Bike(7))
print(Bike(7) in bikes)

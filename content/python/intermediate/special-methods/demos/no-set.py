class Bike:
    def __init__(self, number):
        self.number = number

    def __eq__(self, other):
        if not isinstance(other, Bike):
            return NotImplemented
        return self.number == other.number


seen = {Bike(7), Bike(12)}

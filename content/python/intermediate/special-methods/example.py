class Bike:
    def __init__(self, number, km):
        self.number = number
        self.km = km

    def __repr__(self):
        return f"Bike({self.number}, {self.km})"

    def __str__(self):
        return f"bike {self.number} ({self.km} km)"

    def __eq__(self, other):
        if not isinstance(other, Bike):
            return NotImplemented
        return self.number == other.number

    def __lt__(self, other):
        return self.number < other.number


bikes = [Bike(31, 5), Bike(7, 120), Bike(12, 40)]
print(bikes[1])
print(sorted(bikes))
print(Bike(7, 0) in bikes, Bike(7, 0) == "7")

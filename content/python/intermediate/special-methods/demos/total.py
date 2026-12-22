from functools import total_ordering


@total_ordering
class Bike:
    def __init__(self, number):
        self.number = number

    def __eq__(self, other):
        if not isinstance(other, Bike):
            return NotImplemented
        return self.number == other.number

    def __lt__(self, other):
        if not isinstance(other, Bike):
            return NotImplemented
        return self.number < other.number


print(Bike(7) <= Bike(7), Bike(7) >= Bike(12))

class Bike:
    def __init__(self, number):
        self.number = number

    def __repr__(self):
        return f"Bike({self.number})"

    def __str__(self):
        return f"bike no. {self.number}"


red = Bike(7)
print(red)
print(f"Please take {red}.")
print([red])
print(repr(red))

class Bike:
    def __init__(self, number, km):
        self.number = number
        self.km = km

    def ride(self, km):
        self.km = self.km + km


red = Bike(7, 120)
blue = Bike(12, 40)
red.ride(5)
blue.ride(1)
print(red.km, blue.km)

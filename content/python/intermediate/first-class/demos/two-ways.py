class Bike:
    def __init__(self, km):
        self.km = km

    def ride(self, km):
        self.km = self.km + km


red = Bike(100)
red.ride(5)
Bike.ride(red, 5)
print(red.km)

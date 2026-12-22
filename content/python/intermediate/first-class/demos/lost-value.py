class Bike:
    def __init__(self, km):
        self.km = km

    def ride(self, more):
        km = self.km + more


red = Bike(120)
red.ride(5)
print(red.km)

class Bike:
    def __init__(self, number, km):
        self.number = number
        self.km = km

    def ride(self, km):
        self.km = self.km + km


red = Bike(7, 120)
blue = Bike(12, 40)
red.ride(5)
print(red.number, red.km)
print(blue.number, blue.km)
same = red
same.ride(10)
print(red.km)

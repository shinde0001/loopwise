class Bike:
    def __init__(self, number, km):
        self.number = number
        self.km = km

    def ride(self, km):
        self.km = self.km + km


bike = Bike(input(), int(input()))
bike.ride(int(input()))
print(f"Bike {bike.number}: {bike.km} km")

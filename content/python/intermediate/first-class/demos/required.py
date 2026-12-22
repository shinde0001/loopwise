class Bike:
    def __init__(self, number, km):
        self.number = number
        self.km = km


bikes = []
bikes.append(Bike(7, 120))
bikes.append(Bike(12))

for bike in bikes:
    print(bike.number, bike.km)

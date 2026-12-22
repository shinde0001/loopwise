class Bike:
    per_minute = 15

    def __init__(self, number):
        self.number = number

    def price(self, minutes):
        return minutes * self.per_minute


red = Bike(7)
blue = Bike(12)
blue.per_minute = 10
print(red.price(10), blue.price(10))
Bike.per_minute = 20
print(red.price(10), blue.price(10))

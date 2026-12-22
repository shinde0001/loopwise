class Bike:
    per_minute = 15

    def __init__(self, number):
        self.number = number

    def price(self, minutes):
        return minutes * self.per_minute


class ElectricBike(Bike):
    per_minute = 30

    def __init__(self, number, battery):
        super().__init__(number)
        self.battery = battery

    def price(self, minutes):
        return 100 + super().price(minutes)


for bike in [Bike(7), ElectricBike(21, 80)]:
    print(bike.number, bike.price(10), isinstance(bike, Bike))

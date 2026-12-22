class Bike:
    per_minute = 15

    def price(self, minutes):
        return minutes * self.per_minute


class ElectricBike(Bike):
    per_minute = 30

    def price(self, minutes):
        return 100 + super().price(minutes)


kind = input()
minutes = int(input())
if kind == "electric":
    bike = ElectricBike()
else:
    bike = Bike()
print(bike.price(minutes))

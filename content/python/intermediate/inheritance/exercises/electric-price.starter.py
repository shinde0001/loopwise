class Bike:
    per_minute = 15

    def price(self, minutes):
        return minutes * self.per_minute


kind = input()
minutes = int(input())
bike = Bike()
print(bike.price(minutes))

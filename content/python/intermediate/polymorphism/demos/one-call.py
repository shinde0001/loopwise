class City:
    def price(self, minutes):
        return minutes * 15


class Electric:
    def price(self, minutes):
        return 100 + minutes * 30


class Scooter:
    def price(self, minutes):
        return minutes * 20


for vehicle in [City(), Electric(), Scooter()]:
    print(vehicle.price(10))

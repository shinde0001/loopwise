class Bike:
    def price(self, minutes):
        return minutes * 15


class CargoBike(Bike):
    def price(self, minutes, boxes):
        return minutes * 40 + boxes * 50


for bike in [Bike(), CargoBike()]:
    print(bike.price(10))

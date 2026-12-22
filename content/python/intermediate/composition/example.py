class Battery:
    def __init__(self, percent):
        self.percent = percent

    def km_left(self):
        return self.percent // 2


class ElectricBike:
    def __init__(self, number, battery):
        self.number = number
        self.battery = battery

    def km_left(self):
        return self.battery.km_left()


bike = ElectricBike(21, Battery(80))
print(bike.km_left())
bike.battery = Battery(30)
print(bike.number, bike.km_left())

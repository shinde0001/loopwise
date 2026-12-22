class Battery:
    def __init__(self, percent):
        self.percent = percent

    def use(self, minutes):
        self.percent = max(0, self.percent - minutes // 2)


class ElectricBike:
    def __init__(self, number, battery):
        self.number = number
        self.battery = battery

    def ride(self, minutes):
        self.battery.use(minutes)


bike = ElectricBike(21, Battery(int(input())))
minutes = int(input())
bike.ride(minutes)
print(bike.battery.percent)

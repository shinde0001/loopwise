class Battery:
    def __init__(self, percent):
        self.percent = percent


class ElectricBike:
    def __init__(self, number, battery):
        self.number = number
        self.battery = battery


full = Battery(100)
first = ElectricBike(21, full)
second = ElectricBike(22, full)
first.battery.percent = 40
print(second.battery.percent)

class Battery:
    def __init__(self, percent):
        self.percent = percent


class ElectricBike:
    def __init__(self, battery):
        self.battery = battery


battery = Battery(80)
bike = ElectricBike(battery)
battery.percent = 75
print(bike.battery.percent)

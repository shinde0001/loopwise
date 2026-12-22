class Battery:
    def __init__(self, percent):
        self.percent = percent


class ElectricBike:
    def __init__(self, number, battery):
        self.number = number
        self.battery = battery


bike = ElectricBike(21, Battery(int(input())))
minutes = int(input())
print(bike.battery.percent)

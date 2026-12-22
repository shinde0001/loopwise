class Bike:
    def __init__(self, km):
        self.km = km


red = Bike(120)
red.kms = 125
print(red.km)

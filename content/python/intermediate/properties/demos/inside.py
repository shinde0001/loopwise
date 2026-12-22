class Bike:
    def __init__(self, km):
        self.km = km

    @property
    def km(self):
        return self._km

    @km.setter
    def km(self, value):
        if value < 0:
            raise ValueError("km below 0")
        self._km = value


red = Bike(120)
red.km = 125
print(red.km)

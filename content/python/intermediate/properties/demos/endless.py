class Bike:
    def __init__(self, km):
        self._km = km

    @property
    def km(self):
        return self.km


print(Bike(120).km)

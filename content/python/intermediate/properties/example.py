class Station:
    def __init__(self, name, places):
        self.name = name
        self.places = places
        self._bikes = []

    @property
    def free(self):
        return self.places - len(self._bikes)

    @property
    def places(self):
        return self._places

    @places.setter
    def places(self, value):
        if value < 1:
            raise ValueError("at least one place")
        self._places = value

    def dock(self, number):
        if self.free == 0:
            raise ValueError(f"{self.name} is full")
        self._bikes.append(number)


park = Station("Park", 3)
park.dock(7)
print(park.free)
park.places = 5
print(park.free)
try:
    park.places = 0
except ValueError as error:
    print(error, park.places)

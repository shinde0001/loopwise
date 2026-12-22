class Station:
    def __init__(self, places):
        self.places = places
        self.bikes = []

    @property
    def free(self):
        return self.places - len(self.bikes)

    def dock(self, number):
        self.bikes.append(number)

    def collect_all(self):
        self.bikes = []


park = Station(3)
park.dock(7)
print(park.free)
park.collect_all()
print(park.free)

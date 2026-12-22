class Station:
    def __init__(self, places):
        self.places = places
        self.bikes = []

    @property
    def free(self):
        return self.places - len(self.bikes)


park = Station(3)
print(park.free())

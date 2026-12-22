class Station:
    def __init__(self, places):
        self.places = places
        self.bikes = []

    def is_full(self):
        return len(self.bikes) >= self.places


park = Station(8)
if park.is_full:
    print("Park is full")

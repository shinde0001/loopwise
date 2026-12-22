class Station:
    def __init__(self, places):
        self.places = places
        self.bikes = []
        self.free = places

    def dock(self, number):
        self.bikes.append(number)
        self.free = self.free - 1

    def collect_all(self):
        self.bikes = []


park = Station(3)
park.dock(7)
park.dock(12)
park.collect_all()
print(f"{len(park.bikes)} bikes, {park.free} free")

class Station:
    def __init__(self, name):
        self.name = name
        self.bikes = []


harbour = Station("Harbour")
park = Station("Park")
harbour.bikes.append(7)
print(park.name, park.bikes)

class Station:
    def __init__(self, bikes=[]):
        self.bikes = bikes


park = Station()
harbour = Station()
park.bikes.append(7)
print(harbour.bikes)

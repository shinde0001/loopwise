class Station:
    def __init__(self):
        self._bikes = [7]

    @property
    def bikes(self):
        return self._bikes


park = Station()
park.bikes.append(99)
print(park.bikes)

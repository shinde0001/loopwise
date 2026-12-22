class Station:
    def __init__(self):
        self._bikes = [7]

    @property
    def bikes(self):
        return tuple(self._bikes)


park = Station()
print(park.bikes, len(park.bikes))

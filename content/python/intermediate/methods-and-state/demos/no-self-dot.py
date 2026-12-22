class Station:
    def __init__(self, places):
        self.places = places
        self.bikes = []

    def is_full(self):
        return len(self.bikes) >= self.places

    def dock(self, number):
        if is_full():
            raise ValueError("full")
        self.bikes.append(number)


Station(3).dock(7)

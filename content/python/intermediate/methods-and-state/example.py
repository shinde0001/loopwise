class Station:
    opens = 6

    def __init__(self, name, places):
        if places < 1:
            raise ValueError("a station needs a place")
        self.name = name
        self.places = places
        self.bikes = []

    def is_full(self):
        return len(self.bikes) >= self.places

    def dock(self, number):
        if self.is_full():
            raise ValueError(f"{self.name} is full")
        self.bikes.append(number)


park = Station("Park", 1)
park.dock(7)
try:
    park.dock(12)
except ValueError as error:
    print(error)
print(park.bikes, park.opens)

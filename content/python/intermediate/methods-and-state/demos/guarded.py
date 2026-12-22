class Station:
    def __init__(self, name, places):
        self.name = name
        self.places = places
        self.bikes = []

    def dock(self, number):
        if len(self.bikes) >= self.places:
            raise ValueError(f"{self.name} is full")
        self.bikes.append(number)


park = Station("Park", 2)
for number in [7, 12, 31]:
    try:
        park.dock(number)
    except ValueError as error:
        print(f"bike {number}: {error}")
print(f"{len(park.bikes)} bikes, {park.places} places")

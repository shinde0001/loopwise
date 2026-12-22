class Station:
    def __init__(self, name, places):
        self.name = name
        self.places = places
        self.bikes = []


park = Station("Park", 2)

# Written by the desk:
if len(park.bikes) < park.places:
    park.bikes.append(7)

# Written by the workshop:
park.bikes.append(12)
park.bikes.append(31)

print(f"{park.name}: {len(park.bikes)} bikes, {park.places} places")

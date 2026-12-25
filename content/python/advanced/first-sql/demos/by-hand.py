trips = [(4, "Harbour", 12), (7, "Park", 25), (9, "Harbour", 31),
         (4, "Market", 8), (12, "Park", 40), (7, "Harbour", 19)]

found = []
for bike, station, minutes in trips:
    if station == "Harbour":
        found.append((minutes, bike))
for minutes, bike in sorted(found, reverse=True):
    print(bike, minutes)

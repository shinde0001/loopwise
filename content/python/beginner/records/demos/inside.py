trips = [{"name": "Mira", "minutes": 42}, {"name": "Jo", "minutes": 8}]
found = []
for trip in trips:
    if trip["minutes"] > 30:
        found.append(trip)
found[0]["minutes"] = 45
print(trips[0]["minutes"])

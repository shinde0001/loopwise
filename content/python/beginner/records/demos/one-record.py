trips = []
trip = {}

for name in ["Mira", "Jo", "Ana"]:
    trip["name"] = name
    trips.append(trip)

for trip in trips:
    print(trip["name"])

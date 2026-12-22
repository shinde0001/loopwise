trips = [
    {"name": "Mira", "station": "Harbour"},
    {"name": "Jo", "station": "Park"},
    {"name": "Mira", "station": "Park"},
]

customers = {trip["name"] for trip in trips}
print(len(trips), "trips by", len(customers), "people")
print(sorted(customers))

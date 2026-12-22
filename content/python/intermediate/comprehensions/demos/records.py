trips = [
    {"name": "Mira", "station": "Harbour", "minutes": 42},
    {"name": "Jo", "station": "Park", "minutes": 118},
    {"name": "Ben", "station": "Park", "minutes": 7},
]

print([trip["name"] for trip in trips if trip["station"] == "Park"])
print(sum([trip["minutes"] for trip in trips]))
print(max([trip["minutes"] for trip in trips]))

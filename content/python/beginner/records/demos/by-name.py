trips = [
    {"name": "Mira", "station": "Harbour", "minutes": 42, "bike": 7},
    {"name": "Jo", "station": "Park", "minutes": 8, "bike": 112},
]
total = 0

for trip in trips:
    total = total + trip["minutes"]

print("Minutes:", total)

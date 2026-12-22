trips = [
    {"name": "Mira", "minutes": 42},
    {"name": "Jo", "minutes": 118},
    {"name": "Ben", "minutes": 7},
]

longest = max(trips, key=lambda trip: trip["minutes"])
print(longest["name"], longest["minutes"])

nobody = max([], key=lambda trip: trip["minutes"], default=None)
print(nobody)

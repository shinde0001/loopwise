trips = [
    {"name": "Mira", "minutes": 42},
    {"name": "Jo", "minutes": 8},
    {"name": "Ana", "minutes": 65},
]


def by_minutes(trip):
    return trip["minutes"]


for trip in sorted(trips, key=by_minutes, reverse=True):
    print(trip["name"], trip["minutes"])

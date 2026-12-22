names = ["Mira", "Jo", "Ana"]
trips = [[42, 8, 15], [65], [12, 30]]

for name, minutes in zip(names, trips):
    first, *others = minutes
    print(f"{name} began with {first} minutes, then {len(others)} more trips")

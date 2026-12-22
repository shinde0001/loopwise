bikes = [
    {"number": 7, "kind": "city", "km": 5120},
    {"number": 12, "kind": "cargo", "km": 830},
    {"number": 31, "kind": "city", "km": 2075},
]

for bike in bikes:
    if bike["km"] > 2000:
        print("Bike", bike["number"], "needs a check")

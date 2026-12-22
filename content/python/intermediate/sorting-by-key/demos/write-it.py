bikes = [
    {"id": 7, "station": "Park", "km": 1200},
    {"id": 12, "station": "Harbour", "km": 4500},
    {"id": 31, "station": "Park", "km": 9000},
    {"id": 40, "station": "Harbour", "km": 300},
]

for bike in sorted(bikes, key=lambda b: (b["station"], -b["km"])):
    print(bike["station"], bike["id"], bike["km"])

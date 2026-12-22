per_minute = {"city": 15, "cargo": 40, "scooter": 20}

for kind in ["city", "scooter"]:
    print(kind, per_minute[kind] * 10)

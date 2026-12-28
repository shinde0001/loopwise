STATIONS = ["Harbour", "Station Square", "Hill Park"]
name = input().strip()

if name in STATIONS:
    row = [1 if name == station else 0 for station in STATIONS]
    print(row)
else:
    print("Unknown station")

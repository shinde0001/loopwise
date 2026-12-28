STATIONS = ["Harbour", "Station Square", "Hill Park"]
name = "Hill Park"
row = []
for station in STATIONS:
    if name == station:
        row.append(1)
    else:
        row.append(0)
print(row)

stations = [("Zoo", 18), ("Park", 42), ("Market", 18), ("Harbour", 36)]

for name, trips in sorted(stations, key=lambda s: (-s[1], s[0])):
    print(name, trips)

stations = [("Zoo", 18), ("Park", 42), ("Market", 18)]

print(sorted(stations, key=lambda s: (s[1], -s[0])))

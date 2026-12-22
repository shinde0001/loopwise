stations = [("Zoo", 18), ("Park", 42), ("Market", 18), ("Harbour", 36)]

stations.sort(key=lambda s: s[0], reverse=True)
print(stations)

stations.sort(key=lambda s: s[1])
print(stations)

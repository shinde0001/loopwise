from collections import defaultdict

trips = [("Mira", "Park"), ("Jo", "Harbour"), ("Ben", "Park")]

groups = defaultdict(list)
for name, station in trips:
    groups[station].append(name)

for station, names in groups.items():
    print(station, names)

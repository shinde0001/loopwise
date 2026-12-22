trips = [("Mira", "Park"), ("Jo", "Harbour"), ("Ben", "Park"), ("Ana", "Zoo")]

counts = {}
groups = {}
latest = []

for name, station in trips:
    counts[station] = counts.get(station, 0) + 1
    if station not in groups:
        groups[station] = []
    groups[station].append(name)
    latest.append(name)
    if len(latest) > 2:
        latest.pop(0)

print(counts)
print(groups)
print(latest)

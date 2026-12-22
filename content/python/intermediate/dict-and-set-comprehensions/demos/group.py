starts = [("Mira", "Park"), ("Jo", "Harbour"), ("Ben", "Park")]

groups = {}
for name, station in starts:
    if station not in groups:
        groups[station] = []
    groups[station].append(name)

print(groups)
print({station: len(names) for station, names in groups.items()})

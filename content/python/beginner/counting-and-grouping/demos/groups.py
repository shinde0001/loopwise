trips = ["Mira;Harbour", "Jo;Park", "Ben;Harbour", "Mira;Harbour"]
groups = {}

for line in trips:
    name, station = line.split(";")
    if station not in groups:
        groups[station] = []
    groups[station].append(name)

for station, names in groups.items():
    print(f"{station}: {', '.join(names)}")

stations = [("Zoo", 18, 0), ("Harbour", 36, 4), ("Park", 42, 0), ("Market", 18, 2)]

ranking = sorted(stations, key=lambda s: (-s[1], s[0]))
for i, (name, trips, _) in enumerate(ranking, start=1):
    print(f"{i}. {name}: {trips}")

fewest = min(stations, key=lambda s: s[2])
print("Bring bikes to:", fewest[0])

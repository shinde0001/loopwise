starts = ["Harbour", "Park", "Harbour", "Station", "Park", "Harbour"]
counts = {}

for station in starts:
    counts[station] = counts.get(station, 0) + 1


def by_count(entry):
    return entry[1]


ranking = sorted(counts.items(), key=by_count, reverse=True)
for station, number in ranking:
    print(f"{station:<8} {number}")

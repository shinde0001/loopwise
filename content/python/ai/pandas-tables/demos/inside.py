stations = ["Harbour", "Hill Park", "Harbour", "Hill Park"]
trips = [183, 129, 99, 48]
totals = {}
counts = {}
for station, n in zip(stations, trips):
    totals[station] = totals.get(station, 0) + n
    counts[station] = counts.get(station, 0) + 1
for station in totals:
    print(station, totals[station] / counts[station])

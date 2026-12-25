rows = []
while True:
    line = input()
    if line == "end":
        break
    day, station = line.split()
    rows.append((day, station))

days = []
for day, station in rows:
    if day not in days:
        days.append(day)
for day in days:
    stations = [s for d, s in rows if d == day]
    print(day, max(stations, key=stations.count))

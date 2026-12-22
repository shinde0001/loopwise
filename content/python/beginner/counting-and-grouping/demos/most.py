counts = {"Park": 2, "Harbour": 3, "Station": 1}
best = ""
most = 0

for station, number in counts.items():
    if number > most:
        most = number
        best = station

print(best, most)

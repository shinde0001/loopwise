from itertools import groupby

trips = ["Park", "Harbour", "Park"]
for station, group in groupby(trips):
    print(station, len(list(group)))

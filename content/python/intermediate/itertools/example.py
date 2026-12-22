from itertools import accumulate, chain, groupby, islice

monday = ["Park", "Harbour"]
tuesday = ["Park", "Museum", "Park"]

week = sorted(chain(monday, tuesday))
for station, group in groupby(week):
    print(station, len(list(group)))
print(list(accumulate([3, 0, 5])))
print(list(islice(week, 2)))

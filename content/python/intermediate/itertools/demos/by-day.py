from itertools import groupby

rides = [("Mon", 12), ("Mon", 40), ("Tue", 8)]
for day, group in groupby(rides, key=lambda ride: ride[0]):
    print(day, sum(minutes for _, minutes in group))

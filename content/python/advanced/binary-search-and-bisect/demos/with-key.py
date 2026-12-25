from bisect import bisect_left

trips = [(600, "T1"), (615, "T2"), (630, "T3"), (650, "T4")]

place = bisect_left(trips, 620, key=lambda trip: trip[0])
print(place, trips[place])

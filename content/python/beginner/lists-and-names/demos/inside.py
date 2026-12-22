trips = [42, 7]
backup = trips
trips.append(65)
safe = trips.copy()
trips[0] = 99
trips = [1, 2]
print(trips, backup, safe)

trips = [[12, 9], [20, 25]]
backup = trips.copy()

trips[0][0] = 99
print(backup)

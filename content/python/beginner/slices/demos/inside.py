trips = [42, 7, 65, 18, 5]
part = trips[1:4]
part[0] = 99
start = trips[:2]
rest = trips[2:]
all_again = start + rest
print(part, trips, all_again)

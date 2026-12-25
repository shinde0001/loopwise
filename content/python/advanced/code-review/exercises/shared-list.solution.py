def day_report(trips, long_rides=None):
    if long_rides is None:
        long_rides = []
    for minutes in trips:
        if minutes > 60:
            long_rides.append(minutes)
    return long_rides


while True:
    line = input()
    if line == "end":
        break
    day, *rest = line.split()
    print(day, day_report([int(m) for m in rest]))

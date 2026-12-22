def long_rides(minutes):
    for m in minutes:
        print("checking", m)
        if m > 30:
            yield m


rides = long_rides([45, 12, 50, 8, 90])
print("first long ride:", next(rides))

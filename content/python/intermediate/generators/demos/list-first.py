def long_rides(minutes):
    found = []
    for m in minutes:
        print("checking", m)
        if m > 30:
            found.append(m)
    return found


rides = long_rides([45, 12, 50, 8, 90])
print("first long ride:", rides[0])

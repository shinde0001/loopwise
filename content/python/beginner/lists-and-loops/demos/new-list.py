trips = [42, 3, 2, 18]
real_trips = []
for minutes in trips:
    if minutes >= 5:
        real_trips.append(minutes)
print(real_trips)
print(trips)

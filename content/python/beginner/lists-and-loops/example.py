trips = [42, 7, 65, 18, 90]

total = 0
long_trips = 0
for minutes in trips:
    total += minutes
    if minutes > 60:
        long_trips += 1
print(f"{total} minutes, {long_trips} trips over an hour")

for number, minutes in enumerate(trips, start=1):
    print(f"Trip {number}: {minutes} minutes")

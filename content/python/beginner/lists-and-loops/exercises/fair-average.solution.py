count = int(input())
trips = []
for number in range(count):
    trips.append(int(input()))

real_trips = []
for minutes in trips:
    if minutes >= 2:
        real_trips.append(minutes)

print(real_trips)
if len(real_trips) > 0:
    print(f"Average: {sum(real_trips) / len(real_trips):.1f}")
else:
    print("No real trips")

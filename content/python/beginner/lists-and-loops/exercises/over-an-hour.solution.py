count = int(input())
trips = []
for number in range(count):
    trips.append(int(input()))

long_trips = 0
for minutes in trips:
    if minutes > 60:
        long_trips += 1
print(f"Total: {sum(trips)}")
print(f"Over an hour: {long_trips}")

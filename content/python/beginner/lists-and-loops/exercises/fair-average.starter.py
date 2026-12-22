count = int(input())
trips = []
for number in range(count):
    trips.append(int(input()))

for minutes in trips:
    if minutes < 2:
        trips.remove(minutes)
print(trips)
print(f"Average: {sum(trips) / len(trips):.1f}")

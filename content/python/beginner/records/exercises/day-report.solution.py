def by_minutes(trip):
    return trip["minutes"]


n = int(input())
trips = []
bad = 0

for i in range(n):
    parts = input().split(";")
    if len(parts) == 2 and parts[1].isdigit():
        trips.append({"name": parts[0], "minutes": int(parts[1])})
    else:
        bad = bad + 1

total = 0
for trip in sorted(trips, key=by_minutes, reverse=True):
    print(f"{trip['name']:<10}{trip['minutes']:>5}")
    total = total + trip["minutes"]

if len(trips) > 0:
    print(f"Average: {total / len(trips):.1f}")
print("Bad lines:", bad)

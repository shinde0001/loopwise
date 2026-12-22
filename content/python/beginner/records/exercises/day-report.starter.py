n = int(input())
trips = []
bad = 0

for i in range(n):
    parts = input().split(";")
    trips.append({"name": parts[0], "minutes": int(parts[1])})

for trip in trips:
    print(trip["name"], trip["minutes"])

print("Bad lines:", bad)

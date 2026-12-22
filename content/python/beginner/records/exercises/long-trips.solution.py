n = int(input())
trips = []

for i in range(n):
    name, minutes, bike = input().split(";")
    trips.append({"name": name, "minutes": int(minutes), "bike": bike})

count = 0
for trip in trips:
    if trip["minutes"] > 60:
        print(trip["name"], "on bike", trip["bike"])
        count = count + 1

print("Long trips:", count)

n = int(input())
trips = []

for i in range(n):
    name, minutes, cents = input().split(";")
    trips.append({"name": name, "minutes": int(minutes), "cents": int(cents)})

wanted = input()
count = 0
total = 0

for trip in trips:
    if trip["name"] == wanted:
        print(f"{trip['minutes']} minutes, {trip['cents']} cents")
        count = count + 1
        total = total + trip["cents"]

print(f"Total: {count} trips, {total} cents")

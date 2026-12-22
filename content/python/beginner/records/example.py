lines = ["Mira;42;7", "Jo;8;12", "Ana;65;7", "Mira;13;31"]
trips = []

for line in lines:
    name, minutes, bike = line.split(";")
    trips.append({"name": name, "minutes": int(minutes), "bike": bike})

long_trips = []
total = 0
for trip in trips:
    total = total + trip["minutes"]
    if trip["minutes"] > 30:
        long_trips.append(trip)

print("Name     Minutes")
for trip in long_trips:
    print(f"{trip['name']:<8}{trip['minutes']:>8}")
print("All trips:", total, "minutes")

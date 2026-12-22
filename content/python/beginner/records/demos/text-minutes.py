trips = [{"name": "Mira", "minutes": "42"}, {"name": "Jo", "minutes": "8"}]
longest = trips[0]

for trip in trips:
    if trip["minutes"] > longest["minutes"]:
        longest = trip

print("Longest trip:", longest["name"])

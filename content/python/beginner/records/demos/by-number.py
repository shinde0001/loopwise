trips = [("Mira", "Harbour", 42, 7), ("Jo", "Park", 8, 112)]
total = 0

for trip in trips:
    total = total + trip[3]

print("Minutes:", total)

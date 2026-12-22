trips = [{"name": "Mira", "minutes": 42}, {"name": "Jo", "minute": 8}]
total = 0

for trip in trips:
    total = total + trip["minutes"]

print(total)

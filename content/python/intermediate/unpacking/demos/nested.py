trips = [("Mira", ("Harbour", "Park"), 42), ("Jo", ("Park", "Market"), 8)]

for name, (start, end), minutes in trips:
    print(f"{name}: {start} to {end}, {minutes} minutes")

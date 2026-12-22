names = ["Mira", " mira", "MIRA", "Mira "]
trips = 0

for name in names:
    if name.strip().lower() == "mira":
        trips = trips + 1

print("Trips by Mira:", trips)

opening = ("08:00", "20:00")
start, end = opening
print(f"We are open from {start} to {end}.")

seen = set()
for bike in [7, 12, 7, 31, 12, 7]:
    if bike in seen:
        print("Bike", bike, "again")
    seen.add(bike)
print(len(seen), "different bikes")

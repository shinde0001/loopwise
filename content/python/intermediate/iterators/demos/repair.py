stations = ["Harbour", "Park", "Museum"]
trips = [25, 8, 40]
pairs = list(zip(stations, trips))

for name, number in pairs:
    if number > 20:
        print(name)

print(len(pairs), "pairs are still here")

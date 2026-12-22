stations = ["Harbour", "Park", "Museum"]
trips = [25, 8, 40]
pairs = zip(stations, trips)

print("Busy stations:")
for name, number in pairs:
    if number > 20:
        print(name)

print("All stations:")
for name, number in pairs:
    print(name, number)

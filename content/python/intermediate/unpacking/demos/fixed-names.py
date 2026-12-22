lines = ["Harbour;12;9;15", "Old Mill;4"]

for line in lines:
    station, first, second, third = line.split(";")
    print(station, "began with", first)

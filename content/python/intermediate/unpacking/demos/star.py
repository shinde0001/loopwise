lines = ["Harbour;12;9;15", "Old Mill;4", "Park"]

for line in lines:
    station, *counts = line.split(";")
    print(station, counts)

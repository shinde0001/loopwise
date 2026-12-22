lines = ["Harbour;12;9;15;20", "Park;4;11", "Old Mill"]
drivers = ["Jo", "Ana", "Ben"]

for i, (line, driver) in enumerate(zip(lines, drivers), start=1):
    station, *counts = line.split(";")
    if counts:
        first, *_, last = counts
        print(f"{i}. {station} ({driver}): from {first} to {last}")
    else:
        print(f"{i}. {station} ({driver}): no data")

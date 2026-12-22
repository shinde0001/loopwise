lines = ["Harbour;42", "Park;4x", "Mill;8"]
total = 0
for line in lines:
    station, minutes = line.split(";")
    try:
        total = total + int(minutes)
        print(station, "added")
    except ValueError:
        print("Skipped:", line)
print("Total:", total)

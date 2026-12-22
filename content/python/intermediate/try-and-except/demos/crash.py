lines = ["Harbour;42", "Park;4x", "Mill;8"]
total = 0
for line in lines:
    station, minutes = line.split(";")
    total = total + int(minutes)
    print(station, "added")
print("Total:", total)

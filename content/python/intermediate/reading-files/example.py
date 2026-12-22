with open("trips.txt", "w", encoding="utf-8") as f:
    f.write("7;Harbour;25\n12;Park;40\n\n7;Museum;8\n")

trips = 0
total = 0
with open("trips.txt", encoding="utf-8") as f:
    for line in f:
        line = line.strip()
        if line == "":
            continue
        bike, station, minutes = line.split(";")
        trips += 1
        total += int(minutes)

print(f"{trips} trips, {total} minutes")
print("Closed:", f.closed)

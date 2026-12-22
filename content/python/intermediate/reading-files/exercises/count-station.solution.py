# file: main.py
wanted = input()
count = 0

with open("trips.txt", encoding="utf-8") as f:
    for line in f:
        line = line.strip()
        if line == "":
            continue
        bike, station, minutes = line.split(";")
        if station == wanted:
            count += 1

print(f"{wanted}: {count} trips")
# file: trips.txt
7;Harbour;25
12;Park;40
9;Harbour;8

31;Museum;15
12;Harbour;33
7;Park;12

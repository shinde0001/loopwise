# file: main.py
wanted = input()
total = 0

with open("trips.csv", encoding="utf-8") as f:
    f.readline()
    for line in f:
        parts = line.strip().split(",")
        if parts[1] == wanted:
            total += int(parts[2])

print(f"{wanted}: {total} minutes")
# file: trips.csv
bike,station,minutes
7,Harbour,25
12,"Main Street, north side",40
9,Harbour,8
31,"Main Street, south side",15
12,"Main Street, north side",7
5,"The ""Old"" Mill",30

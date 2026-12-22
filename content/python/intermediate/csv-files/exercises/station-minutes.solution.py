# file: main.py
import csv

wanted = input()
total = 0

with open("trips.csv", encoding="utf-8", newline="") as f:
    for row in csv.DictReader(f):
        if row["station"] == wanted:
            total += int(row["minutes"])

print(f"{wanted}: {total} minutes")
# file: trips.csv
bike,station,minutes
7,Harbour,25
12,"Main Street, north side",40
9,Harbour,8
31,"Main Street, south side",15
12,"Main Street, north side",7
5,"The ""Old"" Mill",30

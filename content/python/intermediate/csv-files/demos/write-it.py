# file: main.py
import csv

totals = {}
with open("trips.csv", encoding="utf-8", newline="") as f:
    for row in csv.DictReader(f):
        station = row["station"]
        totals[station] = totals.get(station, 0) + int(row["minutes"])

with open("totals.csv", "w", encoding="utf-8", newline="") as f:
    writer = csv.writer(f)
    writer.writerow(["station", "minutes"])
    for station, minutes in totals.items():
        writer.writerow([station, minutes])

with open("totals.csv", encoding="utf-8") as f:
    print(f.read(), end="")
# file: trips.csv
bike,station,minutes
7,Harbour,25
12,"Main Street, north side",40
9,Harbour,8

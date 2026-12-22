# file: main.py
import csv


def check(row):
    if not row["station"]:
        raise ValueError("no station")
    if row["minutes"] is None:
        raise ValueError("no minutes")
    minutes = int(row["minutes"])
    if minutes < 1:
        raise ValueError("too short")
    return row["station"], minutes


name = input()
totals = {}

with open(name, encoding="utf-8", newline="") as f:
    for number, row in enumerate(csv.DictReader(f), start=1):
        try:
            station, minutes = check(row)
        except ValueError:
            print(f"Trip {number} skipped")
            continue
        totals[station] = totals.get(station, 0) + minutes

for station in sorted(totals):
    print(f"{station}: {totals[station]}")
print(f"Total: {sum(totals.values())}")
# file: week14.csv
bike,station,minutes
7,Park,25
12,"Main Street, north side",40
9,Park,8
# file: week15.csv
station,bike,minutes
Park,7,30
Park,12
,9,20
"Main Street, north side",31,ten
Harbour,9,0
Harbour,5,12
# file: week16.csv
bike,station,minutes

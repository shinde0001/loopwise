# file: main.py
import csv

with open("trips.csv", encoding="utf-8", newline="") as f:
    for row in csv.DictReader(f):
        print(row["station"], "->", row["minutes"])
# file: trips.csv
bike,station,minutes
7,Harbour,25
12,"Main Street, north side",40
9,Museum,8

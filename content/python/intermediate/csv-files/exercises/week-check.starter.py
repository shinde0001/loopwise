# file: main.py
import csv

name = input()

with open(name, encoding="utf-8", newline="") as f:
    for row in csv.DictReader(f):
        print(row["station"], row["minutes"])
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

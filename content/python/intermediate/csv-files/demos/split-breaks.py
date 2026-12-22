# file: main.py
with open("trips.csv", encoding="utf-8") as f:
    f.readline()
    for line in f:
        parts = line.strip().split(",")
        print("Minutes:", parts[2])
# file: trips.csv
bike,station,minutes
7,Harbour,25
12,"Main Street, north side",40
9,Museum,8

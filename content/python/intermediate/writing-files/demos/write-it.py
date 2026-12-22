# file: main.py
totals = {}
with open("trips.txt", encoding="utf-8") as f:
    for line in f:
        bike, station, minutes = line.strip().split(";")
        totals[station] = totals.get(station, 0) + int(minutes)

with open("report.txt", "w", encoding="utf-8") as f:
    for station in sorted(totals):
        f.write(f"{station}: {totals[station]}\n")

with open("report.txt", encoding="utf-8") as f:
    print(f.read(), end="")
# file: trips.txt
7;Harbour;25
12;Park;40
9;Museum;8
12;Harbour;33

import csv

trips = [
    {"bike": 7, "station": "Harbour", "minutes": 25},
    {"bike": 12, "station": "Main Street, north side", "minutes": 40},
]
columns = ["bike", "station", "minutes"]

with open("trips.csv", "w", encoding="utf-8", newline="") as f:
    writer = csv.DictWriter(f, fieldnames=columns)
    writer.writeheader()
    writer.writerows(trips)

total = 0
with open("trips.csv", encoding="utf-8", newline="") as f:
    for row in csv.DictReader(f):
        print(row["bike"], "|", row["station"])
        total += int(row["minutes"])
print(total, "minutes")

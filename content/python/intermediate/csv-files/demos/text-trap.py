import csv

lines = ["station,minutes", "Harbour,25", "Museum,9"]
rows = list(csv.DictReader(lines))
print(max(row["minutes"] for row in rows))
print(max(int(row["minutes"]) for row in rows))

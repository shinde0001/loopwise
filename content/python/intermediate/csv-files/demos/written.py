import csv

columns = ["station", "note"]
with open("notes.csv", "w", encoding="utf-8", newline="") as f:
    writer = csv.DictWriter(f, fieldnames=columns)
    writer.writeheader()
    writer.writerow({"station": "Harbour", "note": "quiet"})
    writer.writerow({"station": "Main Street, north side", "note": 'sign says "closed"'})

with open("notes.csv", encoding="utf-8") as f:
    print(f.read(), end="")

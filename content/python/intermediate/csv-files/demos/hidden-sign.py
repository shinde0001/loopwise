import csv

# This is how some spreadsheets save a CSV file.
with open("trips.csv", "w", encoding="utf-8-sig", newline="") as f:
    f.write("bike,station\r\n7,Harbour\r\n")

for name in ["utf-8", "utf-8-sig"]:
    with open("trips.csv", encoding=name, newline="") as f:
        rows = list(csv.reader(f))
    print(name, rows[0])

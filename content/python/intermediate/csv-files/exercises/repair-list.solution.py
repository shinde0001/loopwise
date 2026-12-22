import csv

count = int(input())

with open("repairs.csv", "w", encoding="utf-8", newline="") as f:
    writer = csv.DictWriter(f, fieldnames=["bike", "note"])
    writer.writeheader()
    for number in range(count):
        bike, note = input().split(";")
        writer.writerow({"bike": bike, "note": note})

with open("repairs.csv", encoding="utf-8") as f:
    print(f.read(), end="")

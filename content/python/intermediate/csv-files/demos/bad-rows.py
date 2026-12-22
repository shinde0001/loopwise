import csv

lines = ["bike,station,minutes", "7,Harbour,25", "12,Park", "9,Museum,8,late"]
for row in csv.DictReader(lines):
    print(row)

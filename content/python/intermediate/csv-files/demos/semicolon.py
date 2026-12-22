import csv

lines = ["bike;station;minutes", "7;Harbour;25,5"]
print(list(csv.DictReader(lines)))
print(list(csv.DictReader(lines, delimiter=";")))

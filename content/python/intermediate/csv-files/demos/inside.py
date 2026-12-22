import csv

lines = ["bike,station,minutes", '12,"Main Street, north side",40', "9,Museum"]
for row in csv.DictReader(lines):
    station = row["station"]
    minutes = row["minutes"]

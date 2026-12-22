# file: main.py
name = input()
rides = 0
total = 0

with open(name, encoding="utf-8") as f:
    next(f)
    for line in f:
        station, minutes = line.strip().split(";")
        total += int(minutes)
        rides += 1

print(f"{rides} rides, {total} minutes")
# file: monday.csv
station;minutes
Harbour;25
Park;40
Museum;8
# file: tuesday.csv
station;minutes
Park;12
# file: holiday.csv
station;minutes

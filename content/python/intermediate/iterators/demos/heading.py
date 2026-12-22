# file: main.py
with open("trips.csv", encoding="utf-8") as f:
    heading = next(f)
    print("columns:", heading.strip())
    for line in f:
        print(line.strip())
# file: trips.csv
station;minutes
Harbour;25
Park;40

# file: main.py
with open("trips.txt", encoding="utf-8") as f:
    count = len(f.readlines())
    print(count, "trips")
    for line in f:
        print(line.strip())
print("End")
# file: trips.txt
7;Harbour;25
12;Park;40

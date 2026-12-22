# file: main.py
total = 0
with open("trips.txt", encoding="utf-8") as f:
    for number, line in enumerate(f, start=1):
        bike, station, minutes = line.strip().split(";")
        total += int(minutes)
        print(f"{number}. {station}: {minutes}")
print(f"Together: {total} minutes")
# file: trips.txt
7;Harbour;25
12;Park;40
9;Museum;8

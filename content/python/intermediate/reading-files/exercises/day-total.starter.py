# file: main.py
name = input()
total = 0

with open(name, encoding="utf-8") as f:
    for line in f:
        bike, station, minutes = line.strip().split(";")
        total += int(minutes)

print(f"{total} minutes")
# file: monday.txt
7;Harbour;25
12;Park;40
9;Museum;8
# file: tuesday.txt
12;Park;30
9;Harbour;ten

7;Museum
31;Harbour;20
# file: wednesday.txt

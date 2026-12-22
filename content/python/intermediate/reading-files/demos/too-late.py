# file: main.py
with open("trips.txt", encoding="utf-8") as f:
    print("Open")

for line in f:
    print(line.strip())
# file: trips.txt
7;Harbour;25
12;Park;40

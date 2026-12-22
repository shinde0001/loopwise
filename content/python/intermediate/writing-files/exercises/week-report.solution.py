# file: main.py
from collections import defaultdict

smallest = int(input())
totals = defaultdict(int)

with open("trips.txt", encoding="utf-8") as f:
    for line in f:
        line = line.strip()
        if line == "":
            continue
        bike, station, minutes = line.split(";")
        totals[station] += int(minutes)

chosen = [(station, m) for station, m in totals.items() if m >= smallest]
chosen.sort(key=lambda pair: (-pair[1], pair[0]))

with open("report.txt", "w", encoding="utf-8") as f:
    for station, m in chosen:
        f.write(f"{station}: {m}\n")
    f.write(f"Total: {sum(m for station, m in chosen)}\n")

with open("report.txt", encoding="utf-8") as f:
    print(f.read(), end="")
# file: trips.txt
7;Harbour;25
12;Park;40
9;Museum;8
12;Harbour;33

7;Market;40
31;Park;12
# file: report.txt
Old report
Harbour: 310
Park: 190
Market: 120
Museum: 84
Station: 77
Total: 781

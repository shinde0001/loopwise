# file: main.py
smallest = int(input())
totals = {}

# Read trips.txt, and write the new report.txt here.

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

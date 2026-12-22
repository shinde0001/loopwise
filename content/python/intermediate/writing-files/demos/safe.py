# file: main.py
import os

new = [("Harbour", "340"), ("Park", "2l5"), ("Museum", "90")]

try:
    with open("report.new", "w", encoding="utf-8") as f:
        for station, minutes in new:
            f.write(f"{station}: {int(minutes)}\n")
except ValueError as e:
    print("Problem:", e)
else:
    os.replace("report.new", "report.txt")

with open("report.txt", encoding="utf-8") as f:
    print(f.read(), end="")
# file: report.txt
Harbour: 310
Park: 190
Museum: 84

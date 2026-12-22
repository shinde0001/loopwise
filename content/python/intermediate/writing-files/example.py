import os

totals = {"Harbour": 340, "Park": 215}

with open("report.new", "w", encoding="utf-8") as f:
    f.write("Minutes per station\n")
    for station, minutes in totals.items():
        print(f"{station}: {minutes}", file=f)
os.replace("report.new", "report.txt")

with open("history.txt", "a", encoding="utf-8") as f:
    f.write(f"Week 14: {sum(totals.values())}\n")

for name in ["report.txt", "history.txt"]:
    with open(name, encoding="utf-8") as f:
        print(f.read(), end="")

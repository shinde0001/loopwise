totals = {"Harbour": 340, "Park": 215}

with open("report.txt", "w", encoding="utf-8") as f:
    for station, minutes in totals.items():
        f.write(f"{station}: {minutes}\n")

with open("report.txt", encoding="utf-8") as f:
    print(f.read(), end="")

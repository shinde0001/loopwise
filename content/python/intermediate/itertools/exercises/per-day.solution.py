# file: main.py
from itertools import groupby


def rides(name):
    with open(name, encoding="utf-8") as f:
        for line in f:
            day, minutes = line.strip().split(";")
            yield day, int(minutes)


name = input()
for day, group in groupby(sorted(rides(name)), key=lambda ride: ride[0]):
    minutes = [m for _, m in group]
    print(f"{day}: {len(minutes)} rides, {sum(minutes)} minutes")
# file: week.txt
2026-03-02;12
2026-03-01;40
2026-03-02;8
2026-03-01;5
2026-03-03;30
# file: one.txt
2026-05-01;7
# file: none.txt

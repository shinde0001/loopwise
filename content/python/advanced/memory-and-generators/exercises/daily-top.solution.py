from collections import Counter


def report(day, counts):
    best = min(counts, key=lambda s: (-counts[s], s))
    print(day, best)


current = None
counts = Counter()
while True:
    line = input()
    if line == "end":
        break
    day, station = line.split()
    if day != current:
        if current is not None:
            report(current, counts)
        current = day
        counts = Counter()
    counts[station] += 1
if current is not None:
    report(current, counts)

starts = ["Harbour", "Park", "Harbour"]
counts = {}

for name in starts:
    counts[name] = counts.get(name, 0) + 1

print(counts)

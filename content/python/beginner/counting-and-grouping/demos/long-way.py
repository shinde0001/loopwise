starts = ["Harbour", "Park", "Harbour"]
counts = {}

for name in starts:
    if name in counts:
        counts[name] = counts[name] + 1
    else:
        counts[name] = 1

print(counts)

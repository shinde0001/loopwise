starts = ["Park", "Harbour", "Park"]
counts = {}
for name in starts:
    old = counts.get(name, 0)
    counts[name] = old + 1
print(counts)

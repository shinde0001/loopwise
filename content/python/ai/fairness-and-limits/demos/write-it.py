# each record: (group, answer of the model, true label)
records = [
    ("new", 1, 1), ("new", 0, 0), ("new", 0, 1),
    ("older", 1, 0), ("older", 0, 0), ("older", 0, 0), ("older", 1, 1),
]

counts = {}
for group, answer, true in records:
    members, right = counts.get(group, (0, 0))
    counts[group] = (members + 1, right + (answer == true))

for group in sorted(counts):
    members, right = counts[group]
    print(group, right, "of", members)

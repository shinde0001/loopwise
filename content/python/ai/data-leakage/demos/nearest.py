train = [(24, 14, 0), (3, 2, 1), (30, 3, 1)]
new = (4, 3)

best_gap = None
best_label = None
for months, rides, left in train:
    gap = abs(months - new[0]) + abs(rides - new[1])
    if best_gap is None or gap < best_gap:
        best_gap = gap
        best_label = left
print("closest gap", best_gap, "label", best_label)

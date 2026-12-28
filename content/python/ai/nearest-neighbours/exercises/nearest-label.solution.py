new = float(input())
values = input().split()
labels = input().split()

best_gap = None
best_label = None
for value, label in zip(values, labels):
    gap = abs(float(value) - new)
    if best_gap is None or gap < best_gap:
        best_gap = gap
        best_label = label
print("Answer:", best_label)

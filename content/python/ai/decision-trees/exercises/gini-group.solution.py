labels = [int(v) for v in input().split()]

share = sum(labels) / len(labels)
gini = 1 - share ** 2 - (1 - share) ** 2
print("Gini:", f"{gini:.3f}")

def gini(labels):
    share = sum(labels) / len(labels)
    return 1 - share ** 2 - (1 - share) ** 2


stayed_group = [0, 0, 0]
mixed_group = [0, 0, 1, 1, 1]
print(round(gini(stayed_group), 3))
print(round(gini(mixed_group), 3))
after = (3 * gini(stayed_group) + 5 * gini(mixed_group)) / 8
print(round(after, 3))

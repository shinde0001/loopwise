values = [int(v) for v in input().split()]
labels = [int(v) for v in input().split()]


def gini(group):
    share = sum(group) / len(group)
    return 1 - share ** 2 - (1 - share) ** 2


best_limit = None
best_score = None
for limit in sorted(set(values))[:-1]:
    yes = [label for value, label in zip(values, labels) if value <= limit]
    no = [label for value, label in zip(values, labels) if value > limit]
    score = (len(yes) * gini(yes) + len(no) * gini(no)) / len(labels)
    if best_score is None or score < best_score:
        best_limit = limit
        best_score = score

if best_limit is None:
    print("No question possible")
else:
    print("Best: <=", best_limit)
    print("Gini:", f"{best_score:.3f}")

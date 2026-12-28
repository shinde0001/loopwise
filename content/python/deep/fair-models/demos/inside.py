records = [("a", True), ("a", True), ("b", False), ("b", True)]
right = {"a": 0, "b": 0}
total = {"a": 0, "b": 0}
for group, correct in records:
    total[group] += 1
    if correct:
        right[group] += 1
print(right, total)

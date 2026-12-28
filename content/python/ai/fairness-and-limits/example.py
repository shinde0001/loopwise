records = [
    ("new", 1, 1), ("new", 0, 0), ("new", 0, 1),
    ("older", 1, 0), ("older", 0, 0), ("older", 0, 0), ("older", 1, 1),
]


def rates(records, group):
    left = [a for g, a, true in records if g == group and true == 1]
    stayed = [a for g, a, true in records if g == group and true == 0]
    return sum(left), len(left), sum(stayed), len(stayed)


for group in ["new", "older"]:
    found, left, false_alarms, stayed = rates(records, group)
    print(f"{group}: leavers found {found} of {left}, false alarms {false_alarms} of {stayed}")

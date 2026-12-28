records = [
    ("early shift", True), ("early shift", True), ("early shift", True), ("early shift", False),
    ("evening shift", True), ("evening shift", False), ("evening shift", False), ("evening shift", False),
]
for group in ["early shift", "evening shift"]:
    answers = [correct for name, correct in records if name == group]
    print(group, sum(answers), "of", len(answers))

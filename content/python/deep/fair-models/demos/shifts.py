# MADE-UP records of whether a tool helped, for two groups of mechanics.
records = [
    ("early shift", True), ("early shift", True), ("early shift", True), ("early shift", False),
    ("evening shift", True), ("evening shift", False), ("evening shift", False), ("evening shift", False),
]
rates = {}
for group in ["early shift", "evening shift"]:
    answers = [correct for name, correct in records if name == group]
    rates[group] = 100 * sum(answers) // len(answers)
    print(f"{group}: {rates[group]}%")
print("gap:", max(rates.values()) - min(rates.values()), "points")

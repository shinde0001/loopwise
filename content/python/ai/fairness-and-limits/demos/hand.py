# (members, right answers) for each group
groups = {"older": (8, 8), "new": (2, 1)}

total = 0
total_right = 0
for name, (members, right) in groups.items():
    print(name, right, "of", members, "right")
    total += members
    total_right += right
print("all", total_right, "of", total, "right")

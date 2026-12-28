members = [(0, 0), (4, 0), (2, 0), (3, 1), (0, 0), (2, 1), (0, 0), (1, 1)]


def gini(labels):
    share = sum(labels) / len(labels)
    return 1 - share ** 2 - (1 - share) ** 2


everyone = []
yes_group = []
no_group = []
for complaints, left in members:
    everyone.append(left)
    if complaints <= 0:
        yes_group.append(left)
    else:
        no_group.append(left)

print("all eight:", everyone, round(gini(everyone), 3))
print("no complaint:", yes_group, round(gini(yes_group), 3))
print("complaints:", no_group, round(gini(no_group), 3))
after = (len(yes_group) * gini(yes_group) + len(no_group) * gini(no_group)) / len(members)
print("after the question:", round(after, 3))

from collections import defaultdict

groups = defaultdict(list)
groups["Park"].append("Mira")

finished = dict(groups)
print(finished["Park"])
print(finished["Zoo"])

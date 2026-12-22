from collections import defaultdict

groups = defaultdict(list)
groups["Park"].append("Mira")

for station in ["Park", "Zoo", "Market"]:
    if groups[station]:
        print("Somebody started at", station)

print(len(groups), "stations with customers")

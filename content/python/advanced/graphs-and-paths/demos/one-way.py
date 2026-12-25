from collections import defaultdict

roads = defaultdict(list)
for a, b, minutes in [("Harbour", "Park", 6), ("Park", "Zoo", 9)]:
    roads[a].append((b, minutes))

print(roads["Park"])
print(roads["Zoo"])

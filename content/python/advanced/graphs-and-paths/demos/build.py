from collections import defaultdict

ROADS = [("Harbour", "Park", 6), ("Harbour", "Museum", 15), ("Park", "Museum", 5),
         ("Park", "Market", 20), ("Museum", "Market", 7), ("Market", "Zoo", 4)]

roads = defaultdict(list)
for a, b, minutes in ROADS:
    roads[a].append((b, minutes))
    roads[b].append((a, minutes))

print(roads["Park"])
print(roads["Zoo"])
print(len(roads), "stations")

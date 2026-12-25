from collections import defaultdict, deque

ROADS = [("Harbour", "Park", 6), ("Harbour", "Museum", 15), ("Park", "Museum", 5),
         ("Park", "Market", 20), ("Museum", "Market", 7), ("Market", "Zoo", 4)]

roads = defaultdict(list)
for a, b, minutes in ROADS:
    roads[a].append((b, minutes))
    roads[b].append((a, minutes))

steps = {"Harbour": 0}
queue = deque(["Harbour"])
while queue:
    station = queue.popleft()
    for nxt, _ in roads[station]:
        if nxt not in steps:
            steps[nxt] = steps[station] + 1
            queue.append(nxt)

print(steps)

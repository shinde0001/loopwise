from collections import defaultdict, deque

ROADS = [("Harbour", "Park"), ("Park", "Museum"), ("Museum", "Market"), ("Market", "Zoo"), ("Castle", "Bridge")]

roads = defaultdict(list)
for a, b in ROADS:
    roads[a].append(b)
    roads[b].append(a)

steps = {"Harbour": 0}
queue = deque(["Harbour"])
while queue:
    station = queue.popleft()
    for nxt in roads[station]:
        if nxt not in steps:
            steps[nxt] = steps[station] + 1
            queue.append(nxt)

for station in sorted(roads):
    print(station, steps.get(station, "no way"))

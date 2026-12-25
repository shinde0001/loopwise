import heapq
from collections import defaultdict

ROADS = [("Harbour", "Park", 6), ("Harbour", "Museum", 15), ("Park", "Museum", 5),
         ("Park", "Market", 20), ("Museum", "Market", 7), ("Market", "Zoo", 4)]

roads = defaultdict(list)
for a, b, minutes in ROADS:
    roads[a].append((b, minutes))
    roads[b].append((a, minutes))

best = {"Harbour": 0}
heap = [(0, "Harbour")]
while heap:
    minutes, station = heapq.heappop(heap)
    if minutes > best[station]:
        continue
    print("Finished", station, "after", minutes, "minutes")
    for nxt, cost in roads[station]:
        new = minutes + cost
        if nxt not in best or new < best[nxt]:
            best[nxt] = new
            heapq.heappush(heap, (new, nxt))

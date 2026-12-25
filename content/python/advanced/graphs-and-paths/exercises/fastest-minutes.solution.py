import heapq
from collections import defaultdict

roads = defaultdict(list)

n = int(input())
for _ in range(n):
    a, b, minutes = input().split()
    roads[a].append((b, int(minutes)))
    roads[b].append((a, int(minutes)))

start, goal = input().split()
if start not in roads or goal not in roads:
    print("No such station")
else:
    best = {start: 0}
    heap = [(0, start)]
    while heap:
        minutes, station = heapq.heappop(heap)
        if minutes > best[station]:
            continue
        for nxt, cost in roads[station]:
            new = minutes + cost
            if nxt not in best or new < best[nxt]:
                best[nxt] = new
                heapq.heappush(heap, (new, nxt))
    if goal in best:
        print(f"{start} to {goal}: {best[goal]} minutes")
    else:
        print("No way")

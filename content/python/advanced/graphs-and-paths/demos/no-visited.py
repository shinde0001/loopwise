from collections import deque

roads = {"A": ["B"], "B": ["A", "C"], "C": ["B"]}

queue = deque(["A"])
visits = []
while queue and len(visits) < 10:
    station = queue.popleft()
    visits.append(station)
    for nxt in roads[station]:
        queue.append(nxt)

print(visits)
print(len(queue), "still waiting")

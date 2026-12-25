roads = {"A": ["B", "C"], "B": ["A", "D"], "C": ["A", "D"], "D": ["B", "C"]}

steps = {"A": 0}
queue = ["A"]
i = 0
while i < len(queue):
    station = queue[i]
    i += 1
    for nxt in roads[station]:
        if nxt not in steps:
            steps[nxt] = steps[station] + 1
            queue.append(nxt)

print(steps)

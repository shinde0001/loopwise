from collections import defaultdict, deque

roads = defaultdict(list)

n = int(input())
for _ in range(n):
    a, b = input().split()
    roads[a].append(b)
    roads[b].append(a)

start, goal = input().split()
if start not in roads or goal not in roads:
    print("No such station")
else:
    steps = {start: 0}
    queue = deque([start])
    while queue:
        station = queue.popleft()
        for nxt in roads[station]:
            if nxt not in steps:
                steps[nxt] = steps[station] + 1
                queue.append(nxt)
    if goal in steps:
        print(f"{start} to {goal}: {steps[goal]} roads")
    else:
        print("No way")

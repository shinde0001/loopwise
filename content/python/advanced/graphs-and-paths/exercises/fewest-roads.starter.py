from collections import defaultdict, deque

roads = defaultdict(list)

n = int(input())
for _ in range(n):
    a, b = input().split()
    roads[a].append(b)
    roads[b].append(a)

start, goal = input().split()
# Count the fewest roads from start to goal.
print(start, goal)

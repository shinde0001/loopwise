import heapq
from collections import defaultdict

roads = defaultdict(list)

n = int(input())
for _ in range(n):
    a, b, minutes = input().split()
    roads[a].append((b, int(minutes)))
    roads[b].append((a, int(minutes)))

start, goal = input().split()
# Find the fewest minutes from start to goal.
print(start, goal)

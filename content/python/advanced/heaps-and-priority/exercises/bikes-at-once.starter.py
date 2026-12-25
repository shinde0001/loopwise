import heapq

n = int(input())
trips = []
for _ in range(n):
    start, end = input().split()
    trips.append((int(start), int(end)))

# How many bikes are out at the same time, at most?
print(trips)

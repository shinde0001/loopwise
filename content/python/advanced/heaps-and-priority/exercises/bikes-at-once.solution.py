import heapq

n = int(input())
trips = []
for _ in range(n):
    start, end = input().split()
    trips.append((int(start), int(end)))

trips.sort()
out = []
most = 0
for start, end in trips:
    while out and out[0] <= start:
        heapq.heappop(out)
    heapq.heappush(out, end)
    most = max(most, len(out))

print(f"Most at once: {most}")

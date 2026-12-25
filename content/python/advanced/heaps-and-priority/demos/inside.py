import heapq

heap = []
for urgency in [5, 3, 8, 1]:
    heapq.heappush(heap, urgency)

first = heapq.heappop(heap)
print(first, heap)

import heapq

heap = []
for urgency in [5, 3, 8, 1]:
    heapq.heappush(heap, urgency)

print(heap)
print(heap[0], heap[-1])

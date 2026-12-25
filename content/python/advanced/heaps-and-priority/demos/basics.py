import heapq

urgent = []
heapq.heappush(urgent, 3)
heapq.heappush(urgent, 1)
heapq.heappush(urgent, 2)

print("Most urgent:", urgent[0])
print(heapq.heappop(urgent))
print(heapq.heappop(urgent))
print("Left:", urgent)

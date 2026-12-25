import heapq

repairs = []
arrived = 0
for urgency, bike in [(2, 12), (1, 31), (2, 7)]:
    arrived += 1
    heapq.heappush(repairs, (urgency, arrived, bike))

while repairs:
    print(heapq.heappop(repairs))

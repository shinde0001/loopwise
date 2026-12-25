import heapq

URGENCY = {"brakes": 1, "lights": 2, "bell": 3}

repairs = []
arrived = 0
for bike, problem in [(12, "bell"), (31, "brakes"), (7, "lights"), (40, "brakes")]:
    arrived += 1
    heapq.heappush(repairs, (URGENCY[problem], arrived, bike))

print("Next:", repairs[0][2])
while repairs:
    urgency, _, bike = heapq.heappop(repairs)
    print("Fixing bike", bike, "urgency", urgency)

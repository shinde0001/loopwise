import heapq

battery = {"bike 12": 80, "bike 31": 15, "bike 7": 55}

fullest = []
for bike, percent in battery.items():
    heapq.heappush(fullest, (-percent, bike))

minus, bike = heapq.heappop(fullest)
print(bike, -minus)

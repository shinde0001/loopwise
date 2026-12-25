import heapq

battery = [("bike 12", 80), ("bike 31", 15), ("bike 7", 55), ("bike 40", 30)]

charge_first = []
for bike, percent in battery:
    heapq.heappush(charge_first, (percent, bike))

for _ in range(2):
    percent, bike = heapq.heappop(charge_first)
    print("Charge", bike, "at", percent, "percent")

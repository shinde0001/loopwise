import heapq

repairs = []

while True:
    words = input().split()
    if words == ["end"]:
        break
    # "add BIKE URGENCY" and "next"

print(f"Waiting: {len(repairs)}")

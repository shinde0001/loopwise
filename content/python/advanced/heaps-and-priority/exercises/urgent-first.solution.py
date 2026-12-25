import heapq

repairs = []
arrived = 0

while True:
    words = input().split()
    if words == ["end"]:
        break
    if len(words) == 3 and words[0] == "add" and words[2].isdigit():
        arrived += 1
        heapq.heappush(repairs, (int(words[2]), arrived, words[1]))
    elif words == ["next"]:
        if repairs:
            urgency, _, bike = heapq.heappop(repairs)
            print(f"Fixing {bike} (urgency {urgency})")
        else:
            print("Nothing to fix")

print(f"Waiting: {len(repairs)}")

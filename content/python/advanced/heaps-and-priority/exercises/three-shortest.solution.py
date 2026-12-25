import heapq

minutes = [int(part) for part in input().split()]

if minutes:
    shortest = heapq.nsmallest(3, minutes)
    print(f"Shortest: {', '.join(str(m) for m in shortest)}")
else:
    print("No rides")

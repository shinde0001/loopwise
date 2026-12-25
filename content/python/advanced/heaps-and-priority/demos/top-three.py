import heapq

minutes = [42, 8, 65, 15, 30, 5, 90]

print(heapq.nsmallest(3, minutes))
print(heapq.nlargest(2, minutes))

heapq.heapify(minutes)
print(minutes[0])

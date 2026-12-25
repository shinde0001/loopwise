def push(heap, item):
    heap.append(item)
    i = len(heap) - 1
    swaps = 0
    while i > 0 and heap[(i - 1) // 2] > heap[i]:
        parent = (i - 1) // 2
        heap[i], heap[parent] = heap[parent], heap[i]
        i = parent
        swaps += 1
    return swaps


heap = []
most = 0
for item in range(1000, 0, -1):
    most = max(most, push(heap, item))

print("Smallest:", heap[0])
print("Most swaps for one push:", most)

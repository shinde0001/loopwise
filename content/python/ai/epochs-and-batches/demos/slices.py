days = [1, 2, 3, 4, 5, 6, 7, 8]
size = 4
for start in range(0, len(days), size):
    batch = days[start:start + size]
    print(start, batch)

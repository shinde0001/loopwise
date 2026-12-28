values = [94, 86, 92, 103, 183, 145]
low = min(values)
high = max(values)
width = (high - low) / 3
counts = [0, 0, 0]
for v in values:
    place = int((v - low) / width)
    if place == 3:
        place = 2
    counts[place] += 1
print(counts)

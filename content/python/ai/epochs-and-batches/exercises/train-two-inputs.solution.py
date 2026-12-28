days = [
    (1, 1.0, 4.0),
    (2, 2.0, 7.5),
    (3, 1.5, 8.5),
    (4, 3.0, 12.0),
    (5, 2.5, 13.0),
    (6, 1.0, 14.0),
    (2, 3.0, 8.0),
    (3, 2.0, 9.5),
]
line = input().split()
epochs = int(line[0])
size = int(line[1])
w_c = 0
w_t = 0
bias = 0
for epoch in range(epochs):
    for start in range(0, len(days), size):
        batch = days[start:start + size]
        slope_c = 0
        slope_t = 0
        slope_b = 0
        for customers, temp, boxes in batch:
            miss = w_c * customers + w_t * temp + bias - boxes
            slope_c += 2 * miss * customers / len(batch)
            slope_t += 2 * miss * temp / len(batch)
            slope_b += 2 * miss / len(batch)
        w_c -= 0.02 * slope_c
        w_t -= 0.02 * slope_t
        bias -= 0.02 * slope_b
total = 0
for customers, temp, boxes in days:
    miss = w_c * customers + w_t * temp + bias - boxes
    total += miss * miss
print(f"Loss after {epochs} epochs: {total / len(days):.3f}")

photo = [
    [20, 40],
    [200, 160],
]
flat = []
for row in photo:
    for value in row:
        flat.append(value)
print(flat)
brightest = max(flat)
scaled = []
for value in flat:
    scaled.append(value / brightest)
print(scaled)

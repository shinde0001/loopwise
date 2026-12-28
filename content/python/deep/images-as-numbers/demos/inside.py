photo = [
    [30, 30, 30, 30],
    [30, 200, 40, 30],
    [30, 30, 30, 30],
]

total = 0
count = 0
for row in photo:
    for value in row:
        total += value
        count += 1

print("pixels:", count)
print("mean:", total / count)

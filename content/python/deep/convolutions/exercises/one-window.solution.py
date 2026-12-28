window = [[int(v) for v in input().split()] for _ in range(3)]
weights = [[int(v) for v in input().split()] for _ in range(3)]

total = 0
for i in range(3):
    for j in range(3):
        total += window[i][j] * weights[i][j]
print(total)

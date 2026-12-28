picture = [
    [0, 0, 1, 0, 0],
    [0, 0, 1, 0, 0],
    [0, 0, 1, 0, 0],
    [0, 0, 1, 0, 0],
]
weights = [[-1, 0, 1], [-1, 0, 1], [-1, 0, 1]]

output = []
for r in range(len(picture) - 2):
    line = []
    for c in range(len(picture[0]) - 2):
        total = 0
        for i in range(3):
            for j in range(3):
                total += weights[i][j] * picture[r + i][c + j]
        line.append(total)
    output.append(line)

print(output)

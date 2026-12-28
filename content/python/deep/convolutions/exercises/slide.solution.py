rows = int(input())
picture = [[int(v) for v in input().split()] for _ in range(rows)]
weights = [[-1, 0, 1], [-1, 0, 1], [-1, 0, 1]]

for r in range(rows - 2):
    line = []
    for c in range(len(picture[0]) - 2):
        total = 0
        for i in range(3):
            for j in range(3):
                total += weights[i][j] * picture[r + i][c + j]
        line.append(total)
    print(line)

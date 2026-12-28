tray = [
    [1, 1, 0, 0, 0],
    [1, 0, 0, 1, 0],
    [0, 0, 1, 1, 0],
]
labels = [[0] * 5 for _ in range(3)]
count = 0

for row in range(3):
    for col in range(5):
        if tray[row][col] == 1 and labels[row][col] == 0:
            count += 1
            waiting = [(row, col)]
            while waiting:
                r, c = waiting.pop()
                if 0 <= r < 3 and 0 <= c < 5 and tray[r][c] == 1 and labels[r][c] == 0:
                    labels[r][c] = count
                    for dr in [-1, 0, 1]:
                        for dc in [-1, 0, 1]:
                            waiting.append((r + dr, c + dc))

for line in labels:
    print(line)
print("groups:", count)

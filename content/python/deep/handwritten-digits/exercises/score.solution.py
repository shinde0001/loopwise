rows = int(input())
scores = [[float(v) for v in input().split()] for _ in range(rows)]
labels = [int(v) for v in input().split()]

right = 0
for row, label in zip(scores, labels):
    if row.index(max(row)) == label:
        right += 1
print(f"right: {right} of {rows} ({right / rows:.3f})")

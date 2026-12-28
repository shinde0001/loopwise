scores = [
    [0.1, 2.0, 0.4],
    [1.5, 0.2, 0.3],
    [0.3, 0.9, 2.2],
    [0.8, 0.7, 0.1],
]
labels = [1, 0, 2, 1]

right = 0
for row, label in zip(scores, labels):
    guess = row.index(max(row))
    if guess == label:
        right += 1
    print("guess", guess, "label", label)

print("accuracy:", right / len(labels))

labels = [1, 0, 0, 1, 0, 0, 0, 1, 0, 0]
folds = [[0, 1], [2, 3], [4, 5], [6, 7], [8, 9]]

scores = []
for number, fold in enumerate(folds, start=1):
    train_labels = [labels[i] for i in range(len(labels)) if i not in fold]
    answer = 1 if sum(train_labels) * 2 > len(train_labels) else 0
    right = sum(1 for i in fold if labels[i] == answer)
    scores.append(right / len(fold))
    print("fold", number, "answer", answer, "right", right, "of", len(fold))

print("scores:", scores)
print("mean:", round(sum(scores) / len(scores), 2))

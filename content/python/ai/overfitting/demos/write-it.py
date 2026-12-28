train_answers = [1, 0, 0, 1, 0, 0, 1, 0]
train_labels = [1, 0, 0, 1, 0, 1, 1, 0]
test_answers = [1, 0, 1, 0, 0, 1]
test_labels = [0, 0, 1, 1, 0, 0]

train_right = 0
for answer, label in zip(train_answers, train_labels):
    if answer == label:
        train_right += 1

test_right = 0
for answer, label in zip(test_answers, test_labels):
    if answer == label:
        test_right += 1

train_score = train_right / len(train_labels)
test_score = test_right / len(test_labels)
print("train:", train_right, "of", len(train_labels), "-", round(train_score, 2))
print("test: ", test_right, "of", len(test_labels), "-", round(test_score, 2))
print("gap:", round(train_score - test_score, 2))

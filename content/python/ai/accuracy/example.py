y = [0, 0, 1, 0, 0, 0, 1, 0, 1, 0]
p = [0, 0, 1, 0, 1, 0, 0, 0, 1, 0]
lazy = [0] * len(y)


def accuracy_of(answers, truth):
    right = 0
    for answer, label in zip(answers, truth):
        if answer == label:
            right += 1
    return right / len(truth)


print("model:", accuracy_of(p, y))
print("lazy: ", accuracy_of(lazy, y))

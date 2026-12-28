def predict(riders, cut):
    if riders >= cut:
        return 1
    return 0


def mistakes(x, y, cut):
    wrong = 0
    for i in range(len(x)):
        if predict(x[i], cut) != y[i]:
            wrong += 1
    return wrong


def learn(x, y):
    best = 1
    for cut in range(2, 26):
        if mistakes(x, y, cut) < mistakes(x, y, best):
            best = cut
    return best


x = [5, 7, 6, 8, 12, 11, 14, 12]
y = [0, 0, 0, 0, 1, 1, 1, 1]
by_hand = 12
learned = learn(x, y)
print("by hand: cut", by_hand, "mistakes", mistakes(x, y, by_hand))
print("learned: cut", learned, "mistakes", mistakes(x, y, learned))
print("a new day with 10 hundred riders:", predict(10, learned))

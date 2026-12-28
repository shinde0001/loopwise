train = [("M078", 3, 0, 1), ("M080", 6, 0, 1), ("M121", 14, 0, 1), ("M128", 44, 0, 1), ("M141", 31, 0, 0),
         ("M006", 31, 7, 0), ("M008", 36, 17, 0), ("M012", 21, 34, 0), ("M017", 9, 27, 0), ("M024", 45, 17, 0)]
test = [("M146", 22, 0, 1), ("M130", 17, 0, 1), ("M075", 34, 0, 0),
        ("M016", 40, 20, 0), ("M019", 16, 24, 0), ("M011", 16, 15, 1)]


def rule(months, rides):
    return 1 if rides <= 3 else 0


seen = {(months, rides): left for _, months, rides, left in train}


def memory(months, rides):
    return seen.get((months, rides), 0)


def score(model, rows):
    right = 0
    for _, months, rides, left in rows:
        if model(months, rides) == left:
            right += 1
    return right


print("rule:   train", score(rule, train), "of", len(train), "- test", score(rule, test), "of", len(test))
print("memory: train", score(memory, train), "of", len(train), "- test", score(memory, test), "of", len(test))

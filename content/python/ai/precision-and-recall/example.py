y = [1, 1, 0, 1, 0, 0, 1, 0, 1, 0]
chance = [0.9, 0.8, 0.7, 0.6, 0.5, 0.4, 0.3, 0.2, 0.1, 0.05]


def report(border):
    tp = 0
    marked = 0
    for i in range(len(y)):
        if chance[i] >= border:
            marked += 1
            if y[i] == 1:
                tp += 1
    if marked == 0:
        print("border", border, ": nobody marked")
        return
    print("border", border, ": marked", marked, "precision", round(tp / marked, 2), "recall", round(tp / sum(y), 2))


report(0.75)
report(0.55)
report(0.25)

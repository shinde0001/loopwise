# months, rides per month, complaints, left
members = [
    (25, 14, 0, 0), (26, 27, 4, 0), (14, 7, 2, 0), (10, 9, 3, 1),
    (31, 7, 0, 0), (43, 6, 2, 1), (47, 7, 0, 0), (16, 15, 1, 1),
]
names = ["months", "rides per month", "complaints"]


def gini(labels):
    share = sum(labels) / len(labels)
    return 1 - share ** 2 - (1 - share) ** 2


def after_question(column, limit):
    yes = [m[3] for m in members if m[column] <= limit]
    no = [m[3] for m in members if m[column] > limit]
    return (len(yes) * gini(yes) + len(no) * gini(no)) / len(members)


winner = None
for column in range(3):
    values = sorted({m[column] for m in members})
    best_limit, best_score = None, None
    for limit in values[:-1]:
        score = after_question(column, limit)
        if best_score is None or score < best_score:
            best_limit, best_score = limit, score
    print(names[column], "<=", best_limit, "gives", round(best_score, 3))
    if winner is None or best_score < winner[2]:
        winner = (names[column], best_limit, best_score)
print("the tree asks:", winner[0], "<=", winner[1])

validation = [(25, 0), (10, 1), (11, 0), (12, 0), (8, 0), (14, 1), (14, 0), (0, 1), (5, 1), (18, 0)]


def right_answers(limit):
    right = 0
    for rides, left in validation:
        answer = 1 if rides <= limit else 0
        if answer == left:
            right += 1
    return right


best_limit, best_right = None, -1
for limit in [0, 5, 10, 15]:
    right = right_answers(limit)
    print("limit", limit, "right", right, "of", len(validation))
    if right > best_right:
        best_limit, best_right = limit, right

print("chosen limit:", best_limit)

def supervised(x, y):
    biggest_quiet = 0
    for i in range(len(x)):
        if y[i] == 0 and x[i] > biggest_quiet:
            biggest_quiet = x[i]
    return biggest_quiet + 1


def unsupervised(values):
    ordered = sorted(values)
    biggest = 0
    start = ordered[0]
    for i in range(1, len(ordered)):
        gap = ordered[i] - ordered[i - 1]
        if gap > biggest:
            biggest = gap
            start = ordered[i]
    return start


def hires(plan, day):
    table = {"morning": [10, 12, 11], "evening": [14, 15, 13]}
    return table[plan][day]


def reinforcement():
    best_plan = ""
    best_total = -1
    for plan in ["morning", "evening"]:
        total = 0
        for day in range(3):
            total += hires(plan, day)
        if total > best_total:
            best_total = total
            best_plan = plan
    return best_plan


x = [5, 7, 6, 8, 12, 11, 14, 12]
y = [0, 0, 0, 0, 1, 1, 1, 1]
stations = [3, 4, 5, 21, 22, 25, 4, 23]
print("supervised: the cut is", supervised(x, y))
print("unsupervised: the second group starts at", unsupervised(stations))
print("reinforcement: the best plan is", reinforcement())

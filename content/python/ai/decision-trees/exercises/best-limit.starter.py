values = [int(v) for v in input().split()]
labels = [int(v) for v in input().split()]


def gini(group):
    share = sum(group) / len(group)
    return 1 - share ** 2 - (1 - share) ** 2


# Try every different value except the biggest as the limit.
# A member goes to the yes group when its value is at most the limit.

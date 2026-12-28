import math

LISTS = {"the": [0, 0], "river": [2, 0], "savings": [0, 2], "bank": [1, 1]}


def softmax(scores):
    powers = [math.exp(s) for s in scores]
    return [p / sum(powers) for p in powers]


def dot(a, b):
    return sum(x * y for x, y in zip(a, b))

words = input().split()
# Every word looks only at itself and the words BEFORE it.
# Print each word with its new list, such as: bank 1.40 0.47

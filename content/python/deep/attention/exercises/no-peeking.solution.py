import math

LISTS = {"the": [0, 0], "river": [2, 0], "savings": [0, 2], "bank": [1, 1]}


def softmax(scores):
    powers = [math.exp(s) for s in scores]
    return [p / sum(powers) for p in powers]


def dot(a, b):
    return sum(x * y for x, y in zip(a, b))

words = input().split()
for position, word in enumerate(words):
    seen = words[:position + 1]
    shares = softmax([dot(LISTS[word], LISTS[w]) for w in seen])
    new = [sum(s * LISTS[w][k] for s, w in zip(shares, seen)) for k in range(2)]
    print(f"{word} {new[0]:.2f} {new[1]:.2f}")

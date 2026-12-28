import math

LISTS = {"the": [0, 0], "river": [2, 0], "savings": [0, 2], "bank": [1, 1]}


def softmax(scores):
    powers = [math.exp(s) for s in scores]
    return [p / sum(powers) for p in powers]


def dot(a, b):
    return sum(x * y for x, y in zip(a, b))

query = [1, 1]
keys = {"the": [0, 0], "river": [2, 0], "bank": [1, 1]}
scale = 1

scores = [scale * dot(query, key) for key in keys.values()]
for word, share in zip(keys, softmax(scores)):
    print(f"{word:6} {share:.2f}")

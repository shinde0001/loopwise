import math

LISTS = {"the": [0, 0], "river": [2, 0], "savings": [0, 2], "bank": [1, 1]}


def softmax(scores):
    powers = [math.exp(s) for s in scores]
    return [p / sum(powers) for p in powers]


def dot(a, b):
    return sum(x * y for x, y in zip(a, b))

words = input().split()
if any(word not in LISTS for word in words) or not words:
    print("unknown word")
else:
    last = LISTS[words[-1]]
    shares = softmax([dot(last, LISTS[w]) for w in words])
    print(" ".join(f"{s:.2f}" for s in shares))
    new = [sum(s * LISTS[w][k] for s, w in zip(shares, words)) for k in range(2)]
    print(f"{new[0]:.2f} {new[1]:.2f}")

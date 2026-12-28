import math

LISTS = {"the": [0, 0], "river": [2, 0], "savings": [0, 2], "bank": [1, 1]}


def softmax(scores):
    powers = [math.exp(s) for s in scores]
    return [p / sum(powers) for p in powers]


def dot(a, b):
    return sum(x * y for x, y in zip(a, b))


def attend(word, words):
    scores = [dot(LISTS[word], LISTS[other]) for other in words]
    shares = softmax(scores)
    new = [0.0, 0.0]
    for share, other in zip(shares, words):
        new[0] += share * LISTS[other][0]
        new[1] += share * LISTS[other][1]
    return scores, shares, new


for text in ["the river bank", "the savings bank", "the the bank"]:
    words = text.split()
    scores, shares, new = attend("bank", words)
    print(text)
    print("  scores", scores)
    print("  shares", [round(s, 2) for s in shares])
    print("  bank becomes", [round(n, 2) for n in new])

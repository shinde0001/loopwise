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


for text in ["the river bank", "river the bank", "bank river the"]:
    new = attend("bank", text.split())[2]
    print(f"{text:16} bank becomes", [round(n, 2) for n in new])

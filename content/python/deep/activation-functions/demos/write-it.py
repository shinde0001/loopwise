import math


def softmax(scores):
    top = max(scores)
    e = [math.exp(s - top) for s in scores]
    total = sum(e)
    return [v / total for v in e]


names = ["scratch", "flat tyre", "bent wheel"]
scores = [2.0, 1.0, 0.0]
for name, p in zip(names, softmax(scores)):
    print(f"{name:<10} {p:.3f} " + "#" * round(p * 30))

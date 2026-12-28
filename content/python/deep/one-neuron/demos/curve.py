import math


def sigmoid(z):
    return 1 / (1 + math.exp(-z))


for z in [-6, -2, -1, 0, 1, 2, 6]:
    bar = "#" * round(sigmoid(z) * 30)
    print(f"{z:+d} {sigmoid(z):.3f} {bar}")

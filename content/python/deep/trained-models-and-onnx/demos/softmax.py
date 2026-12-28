import math


def chances(scores):
    powers = [math.exp(s) for s in scores]
    return [p / sum(powers) for p in powers]


print("lamp shines:", [round(c, 3) for c in chances([4.2, 1.0])])
print("lamp is dead:", [round(c, 3) for c in chances([0.0, 2.8])])

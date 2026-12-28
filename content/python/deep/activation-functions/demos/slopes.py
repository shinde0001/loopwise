import math


def sigmoid(z):
    return 1 / (1 + math.exp(-z))


nudge = 0.0001
for z in [-5, 0, 5]:
    s = (sigmoid(z + nudge) - sigmoid(z)) / nudge
    r = (max(0, z + nudge) - max(0, z)) / nudge
    print(f"z {z:+d}: slope of sigmoid {s:.3f}, slope of relu {r:.0f}")

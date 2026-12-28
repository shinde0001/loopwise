import math

weights = [1, 2]
bias = -3.5
evenings = [[2, 0], [2, 1], [4, 0], [3, 1]]

for x in evenings:
    z = bias
    for i in range(len(x)):
        z += weights[i] * x[i]
    p = 1 / (1 + math.exp(-z))
    action = "send" if p > 0.5 else "wait"
    print(f"{x} z {z:+.1f} p {p:.2f} {action}")

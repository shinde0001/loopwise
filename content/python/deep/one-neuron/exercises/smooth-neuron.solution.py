import math


def neuron(x, weights, bias):
    z = bias
    for i in range(len(x)):
        z += weights[i] * x[i]
    return 1 / (1 + math.exp(-z))


x = [float(t) for t in input().split()]
weights = [float(t) for t in input().split()]
bias = float(input())
print(f"{neuron(x, weights, bias):.3f}")

import numpy as np


def layer(x, weights, bias):
    return np.maximum(0, weights @ x + bias)


x = np.array([2.0, 1.0])
W1 = np.array([[1.0, -1.0], [0.5, 2.0], [-1.0, 1.0]])
b1 = np.array([0.0, -1.0, 0.0])
W2 = np.array([[1.0, 1.0, 1.0]])
b2 = np.array([0.0])

hidden = layer(x, W1, b1)
out = W2 @ hidden + b2
print("hidden", hidden.tolist())
print("output", out.tolist())

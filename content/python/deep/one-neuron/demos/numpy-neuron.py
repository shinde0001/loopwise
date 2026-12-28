import numpy as np

weights = np.array([1.0, 2.0])
bias = -3.5
evenings = np.array([[2, 0], [2, 1], [4, 0], [3, 1]])

z = evenings @ weights + bias
p = 1 / (1 + np.exp(-z))
print(z.tolist())
print(np.round(p, 2).tolist())
print((p > 0.5).tolist())

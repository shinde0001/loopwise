import numpy as np

W = np.array([[2, 0, 1], [0, 3, 1]])
bias = np.array([1, -1])
X = np.array([[1, 2, 3], [0, 0, 0], [1, 1, 1], [3, 0, 1]])

Z = X @ W.T + bias
print("X", X.shape, "W.T", W.T.shape, "Z", Z.shape)
print(Z.tolist())

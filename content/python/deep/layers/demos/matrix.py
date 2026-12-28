import numpy as np

W = np.array([[2, 0, 1], [0, 3, 1]])
bias = np.array([1, -1])
x = np.array([1, 2, 3])

print("W shape", W.shape)
print("x shape", x.shape)
print("z", (W @ x + bias).tolist())

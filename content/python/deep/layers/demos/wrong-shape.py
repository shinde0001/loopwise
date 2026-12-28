import numpy as np

W = np.array([[2, 0, 1], [0, 3, 1]])
x = np.array([1, 2])
try:
    print(W @ x)
except ValueError:
    print("ValueError: the shapes", W.shape, "and", x.shape, "do not fit")

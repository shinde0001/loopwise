import numpy as np

flat = np.array([1, 2, 3, 4])
print(flat.shape)

table = flat.reshape(-1, 1)
print(table.shape)
print(table.tolist())

two = np.array([[1, 1.0], [2, 2.0], [3, 1.5]])
print(two.shape)

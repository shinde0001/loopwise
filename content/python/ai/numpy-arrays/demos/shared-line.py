import numpy as np

x = np.array([1, 2, 3, 4])
p = 2 * x + 1

print(x.tolist())
print(p.tolist())
print(p.shape)

y = np.array([3, 5, 7, 9])
print((p - y).tolist())

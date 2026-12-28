import numpy as np

y = np.array([0, 0, 1, 0, 0, 0, 1, 0, 1, 0])
p = np.array([0, 0, 1, 0, 1, 0, 0, 0, 1, 0])

print((p == y).tolist())
print("right:", (p == y).sum())
print("accuracy:", (p == y).mean())

import numpy as np

rows = [input().split() for _ in range(3)]
grid = np.array(rows, dtype=int)

print("Per station:", grid.sum(axis=1).tolist())
print("Per day:", grid.sum(axis=0).tolist())

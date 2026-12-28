import numpy as np

grid = np.array([
    [94, 86, 92, 103],
    [132, 107, 138, 143],
    [51, 49, 51, 51],
])

print("all:", grid.sum())
print("per day:", grid.sum(axis=0).tolist())
print("per station:", grid.sum(axis=1).tolist())
print("mean per station:", grid.mean(axis=1).round(1).tolist())
print("min per day:", grid.min(axis=0).tolist())
print("max per station:", grid.max(axis=1).tolist())

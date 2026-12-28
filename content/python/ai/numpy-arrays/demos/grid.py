import numpy as np

grid = np.array([
    [94, 86, 92, 103],
    [132, 107, 138, 143],
    [51, 49, 51, 51],
])

print(grid.shape)
print(grid[1, 2])
print(grid[0].tolist())
print(grid[:, 0].tolist())
print(grid[1:, 1:3].tolist())

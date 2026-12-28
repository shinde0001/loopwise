import numpy as np

trips = np.array([94, 86, 92, 103, 183, 145, 151])

print(trips[0], trips[-1])
print(trips[1:4].tolist())
print(trips[:3].tolist())
print(trips[4:].tolist())
print(trips[::2].tolist())

import numpy as np

trips = np.array([94, 86, 92])
trips[0] = 94.9
print(trips.tolist())

trips = trips.astype(float)
trips[0] = 94.9
print(trips.tolist())

import numpy as np

trips = np.array([94, 86, 92, 103, 183, 145, 151])

busy = trips > 100
print(busy.tolist())
print(busy.sum())
print(busy.mean().round(3))
print(trips[busy].tolist())
print(trips[(trips > 90) & (trips < 150)].tolist())

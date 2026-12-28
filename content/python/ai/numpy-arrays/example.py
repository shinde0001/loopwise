import numpy as np

trips = np.array([94, 86, 92, 103, 183, 145, 151])
busy = trips > 100

print("days:", trips.shape[0])
print("mean:", round(trips.mean(), 1))
print("busy days:", busy.sum())
print("busy trips:", trips[busy].tolist())
print("doubled:", (trips * 2).tolist())

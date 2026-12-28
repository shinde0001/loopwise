import numpy as np

week = np.array([94, 86, 92, 103, 183, 145, 151])

print(week.sum())
print(round(week.mean(), 1))
print(week.max())
print((week > week.mean()).sum())

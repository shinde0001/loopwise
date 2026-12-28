import numpy as np

week = np.array([94, 86, 92, 103, 183, 145, 151])
first_days = week[:3]
first_days[0] = 0

print(week.tolist())

safe = week[:3].copy()
safe[1] = 0
print(week.tolist())
print(safe.tolist())

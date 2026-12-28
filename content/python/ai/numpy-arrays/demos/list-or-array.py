import numpy as np

as_list = [94, 86, 92]
as_array = np.array([94, 86, 92])

print(as_list * 2)
print((as_array * 2).tolist())
print(as_list + [1, 1, 1])
print((as_array + np.array([1, 1, 1])).tolist())

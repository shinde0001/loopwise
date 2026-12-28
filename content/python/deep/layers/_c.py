import numpy as np
W = np.array([[1, 2]])
bias = np.array([-3])
print((W @ np.array([1, 1]) + bias).tolist())

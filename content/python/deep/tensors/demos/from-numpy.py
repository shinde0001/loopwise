import numpy as np
import torch

a = np.array([1.0, 2.0, 3.0])
shared = torch.from_numpy(a)
copy = torch.tensor(a)

a[0] = 99
print(shared.tolist())
print(copy.tolist())
print(shared.dtype)

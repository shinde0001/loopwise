import torch
import torch.nn.functional as F

values = torch.tensor([[1.0, 3.0, 2.0, 0.0],
                       [4.0, 2.0, 1.0, 1.0],
                       [0.0, 1.0, 9.0, 5.0],
                       [1.0, 1.0, 2.0, 2.0]]).reshape(1, 1, 4, 4)

print(F.max_pool2d(values, 2)[0, 0].int().tolist())

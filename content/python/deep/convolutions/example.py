import torch
import torch.nn.functional as F

picture = torch.zeros(1, 1, 4, 5)
picture[0, 0, :, 2] = 1.0

weights = torch.tensor([[-1.0, 0.0, 1.0],
                        [-1.0, 0.0, 1.0],
                        [-1.0, 0.0, 1.0]]).reshape(1, 1, 3, 3)

output = F.conv2d(picture, weights)
print(picture[0, 0].int().tolist())
print(output.shape)
print(output[0, 0].int().tolist())

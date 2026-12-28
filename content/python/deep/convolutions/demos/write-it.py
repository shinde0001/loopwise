import torch
import torch.nn.functional as F

picture = torch.zeros(1, 1, 5, 5)
picture[0, 0, 2, :] = 1.0

upright = torch.tensor([[-1.0, 0, 1], [-1, 0, 1], [-1, 0, 1]])
flat = upright.T

for name, weights in [("upright", upright), ("flat", flat)]:
    output = F.conv2d(picture, weights.reshape(1, 1, 3, 3))
    print(name, output[0, 0].int().tolist())

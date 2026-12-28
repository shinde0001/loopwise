import torch.nn as nn


def size(layer):
    return sum(p.numel() for p in layer.parameters())


print("dense, 64 to 64:", size(nn.Linear(64, 64)))
print("conv, 1 to 8 filters:", size(nn.Conv2d(1, 8, 3)))
print("conv, 8 to 16 filters:", size(nn.Conv2d(8, 16, 3)))

import torch
import torch.nn as nn

picture = torch.zeros(1, 1, 8, 8)

for padding in [0, 1]:
    layer = nn.Conv2d(1, 4, 3, padding=padding)
    print("padding", padding, "->", tuple(layer(picture).shape))

pooled = nn.MaxPool2d(2)(nn.Conv2d(1, 4, 3, padding=1)(picture))
print("after pooling ->", tuple(pooled.shape))

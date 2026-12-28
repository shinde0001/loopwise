import torch
from torch import nn

layer = nn.Linear(3, 2)
print(layer.weight.shape, layer.bias.shape)

with torch.no_grad():
    layer.weight.copy_(torch.tensor([[2.0, 0.0, 1.0], [0.0, 3.0, 1.0]]))
    layer.bias.copy_(torch.tensor([1.0, -1.0]))
    print(layer(torch.tensor([[1.0, 2.0, 3.0]])).tolist())

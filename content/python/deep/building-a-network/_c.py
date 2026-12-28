import torch
from torch import nn
net = nn.Linear(4, 2)
print(list(net(torch.zeros(7, 4)).shape))

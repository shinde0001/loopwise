import torch
from torch import nn

a, b = [float(t) for t in input().split()]

net = nn.Sequential(nn.Linear(2, 2), nn.ReLU(), nn.Linear(2, 1))
with torch.no_grad():
    net[0].weight.copy_(torch.tensor([[1.0, 1.0], [1.0, 1.0]]))
    net[0].bias.copy_(torch.tensor([0.0, -1.0]))
    net[2].weight.copy_(torch.tensor([[1.0, -2.0]]))
    net[2].bias.copy_(torch.tensor([0.0]))
    print(f"{net(torch.tensor([[a, b]])).item():.1f}")

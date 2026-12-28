import torch
from torch import nn

a, b = [float(t) for t in input().split()]

net = nn.Sequential(nn.Linear(2, 2), nn.ReLU(), nn.Linear(2, 1))
# set the dock weights: hidden [[1,1],[1,1]] bias [0,-1], output [[1,-2]] bias [0]
print(a, b)

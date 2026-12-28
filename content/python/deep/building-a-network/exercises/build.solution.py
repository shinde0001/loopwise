import torch
from torch import nn

inputs, hidden, outputs = [int(t) for t in input().split()]

model = nn.Sequential(nn.Linear(inputs, hidden), nn.ReLU(), nn.Linear(hidden, outputs))
print(sum(p.numel() for p in model.parameters()), "numbers")
print("output", list(model(torch.zeros(3, inputs)).shape))

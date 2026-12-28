import torch
from torch import nn

torch.manual_seed(0)
for hidden in [8, 32, 128]:
    model = nn.Sequential(nn.Linear(64, hidden), nn.ReLU(), nn.Linear(hidden, 10))
    numbers = sum(p.numel() for p in model.parameters())
    out = model(torch.zeros(1, 64))
    print(f"hidden {hidden:3d}: {numbers} numbers, output shape {list(out.shape)}")

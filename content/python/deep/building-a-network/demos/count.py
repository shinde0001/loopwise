from torch import nn

model = nn.Sequential(nn.Linear(64, 32), nn.ReLU(), nn.Linear(32, 10))
for name, p in model.named_parameters():
    print(name, list(p.shape), p.numel())

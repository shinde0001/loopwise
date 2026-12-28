import numpy as np
import torch
import torch.nn as nn
import torch.nn.functional as F

torch.manual_seed(0)
hidden = torch.tensor([[-1.0, 0, 1], [-2, 0, 2], [-1, 0, 1]]).reshape(1, 1, 3, 3) / 4
train = torch.tensor(np.random.default_rng(0).integers(0, 2, (1, 1, 12, 12)), dtype=torch.float32)
target = F.conv2d(train, hidden)

layer = nn.Conv2d(1, 1, 3, bias=False)
with torch.no_grad():
    layer.weight.zero_()
optimizer = torch.optim.SGD(layer.parameters(), lr=0.1)

for epoch in range(121):
    loss = ((layer(train) - target) ** 2).mean()
    if epoch % 40 == 0:
        print(f"epoch {epoch:3d}  loss {loss.item():.4f}")
    optimizer.zero_grad()
    loss.backward()
    optimizer.step()

test = torch.tensor(np.random.default_rng(1).integers(0, 2, (1, 1, 12, 12)), dtype=torch.float32)
with torch.no_grad():
    print(f"test loss {((layer(test) - F.conv2d(test, hidden)) ** 2).mean().item():.4f}")
    for row in layer.weight[0, 0].tolist():
        print([round(w, 2) + 0 for w in row])

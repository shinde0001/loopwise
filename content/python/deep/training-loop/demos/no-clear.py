import torch
from torch import nn

x = torch.tensor([[1.0], [2.0], [3.0], [4.0]])
y = torch.tensor([[3.0], [5.0], [7.0], [9.0]])

for clear in [True, False]:
    model = nn.Linear(1, 1)
    with torch.no_grad():
        model.weight.fill_(0)
        model.bias.fill_(0)
    optimizer = torch.optim.SGD(model.parameters(), lr=0.05)
    for step in range(30):
        if clear:
            optimizer.zero_grad()
        loss = ((model(x) - y) ** 2).mean()
        loss.backward()
        optimizer.step()
    print(f"clear {clear}: loss {((model(x) - y) ** 2).mean().item():.2f}")

import torch
from torch import nn

rate = float(input())
steps = int(input())
x = torch.tensor([[1.0], [2.0], [3.0], [4.0]])
y = torch.tensor([[3.0], [5.0], [7.0], [9.0]])
model = nn.Linear(1, 1)
with torch.no_grad():
    model.weight.fill_(0)
    model.bias.fill_(0)

loss_fn = nn.MSELoss()
optimizer = torch.optim.SGD(model.parameters(), lr=rate)
for _ in range(steps):
    optimizer.zero_grad()
    loss_fn(model(x), y).backward()
    optimizer.step()
print(f"weight {model.weight.item():.2f}")
print(f"bias {model.bias.item():.2f}")
print(f"loss {loss_fn(model(x), y).item():.2f}")

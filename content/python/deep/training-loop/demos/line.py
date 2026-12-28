import torch
from torch import nn

x = torch.tensor([[1.0], [2.0], [3.0], [4.0]])
y = torch.tensor([[3.0], [5.0], [7.0], [9.0]])

model = nn.Linear(1, 1)
with torch.no_grad():
    model.weight.fill_(0)
    model.bias.fill_(0)
loss_fn = nn.MSELoss()
optimizer = torch.optim.SGD(model.parameters(), lr=0.05)

for step in range(1, 401):
    optimizer.zero_grad()
    loss = loss_fn(model(x), y)
    loss.backward()
    optimizer.step()
    if step in [1, 2, 10, 400]:
        now = loss_fn(model(x), y).item()
        print(f"step {step:3d}: weight {model.weight.item():.2f} "
              f"bias {model.bias.item():.2f} loss {now:.2f} (before {loss.item():.2f})")

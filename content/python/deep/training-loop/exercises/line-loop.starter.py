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

# loss function, optimizer and the loop
print(f"weight {model.weight.item():.2f}")

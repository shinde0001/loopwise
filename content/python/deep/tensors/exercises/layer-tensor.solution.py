import torch

x = torch.tensor([float(t) for t in input().split()])
w = torch.tensor([float(t) for t in input().split()])
bias = float(input())

z = w @ x + bias
print(f"{z.item():.2f}")
print(f"{torch.relu(z).item():.2f}")

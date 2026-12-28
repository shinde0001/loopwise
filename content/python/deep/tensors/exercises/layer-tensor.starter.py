import torch

x = torch.tensor([float(t) for t in input().split()])
w = torch.tensor([float(t) for t in input().split()])
bias = float(input())

# z = w @ x + bias, then ReLU
print(x.tolist())

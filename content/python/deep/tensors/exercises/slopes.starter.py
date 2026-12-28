import torch

x = torch.tensor([float(t) for t in input().split()])
y = torch.tensor([float(t) for t in input().split()])
w = torch.tensor(float(input()), requires_grad=True)

# loss: the mean of the squared misses of p = w * x
print(x.tolist())

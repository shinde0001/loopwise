import torch

x = torch.tensor([float(t) for t in input().split()])
y = torch.tensor([float(t) for t in input().split()])
w = torch.tensor(float(input()), requires_grad=True)

loss = ((w * x - y) ** 2).mean()
loss.backward()
print(f"loss {loss.item():.2f}")
print(f"slope {w.grad.item():.2f}")

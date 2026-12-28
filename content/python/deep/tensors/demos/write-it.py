import torch

x = torch.tensor([1.0, 2.0, 3.0, 4.0])
y = torch.tensor([3.0, 5.0, 7.0, 9.0])
w = torch.tensor(0.0, requires_grad=True)
b = torch.tensor(0.0, requires_grad=True)

loss = ((w * x + b - y) ** 2).mean()
loss.backward()
print(f"loss {loss.item():.2f}")
print(f"slopes {w.grad.item():.2f} {b.grad.item():.2f}")

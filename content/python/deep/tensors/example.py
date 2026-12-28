import torch

x, y = torch.tensor(2.0), torch.tensor(5.0)
w1 = torch.tensor(1.0, requires_grad=True)
b1 = torch.tensor(-1.0, requires_grad=True)
w2 = torch.tensor(3.0, requires_grad=True)
b2 = torch.tensor(0.0, requires_grad=True)

h = torch.relu(w1 * x + b1)
p = w2 * h + b2
loss = (p - y) ** 2
print("p", p.item(), "loss", loss.item())

loss.backward()
print("slopes", w1.grad.item(), b1.grad.item(), w2.grad.item(), b2.grad.item())

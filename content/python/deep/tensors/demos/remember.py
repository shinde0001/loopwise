import torch

w = torch.tensor(3.0, requires_grad=True)
loss = (w * 2 - 10) ** 2
print(loss.item(), loss.requires_grad)
loss.backward()
print(w.grad.item())

with torch.no_grad():
    loss = (w * 2 - 10) ** 2
print(loss.item(), loss.requires_grad)

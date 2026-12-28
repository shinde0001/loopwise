import torch

w = torch.tensor(3.0, requires_grad=True)
for step in range(3):
    loss = (w * 2 - 10) ** 2
    loss.backward()
    print("grad", w.grad.item())

w.grad = None
((w * 2 - 10) ** 2).backward()
print("after clearing", w.grad.item())

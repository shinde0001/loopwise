import torch
w = torch.tensor(1.0, requires_grad=True)
(w * 4).backward()
(w * 4).backward()
print(w.grad.item())

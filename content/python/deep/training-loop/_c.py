import torch
w = torch.tensor(2.0, requires_grad=True)
optimizer = torch.optim.SGD([w], lr=0.5)
(w * 3).backward()
optimizer.step()
print(w.item())

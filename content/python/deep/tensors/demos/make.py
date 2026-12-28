import torch

W = torch.tensor([[2.0, 0.0, 1.0], [0.0, 3.0, 1.0]])
bias = torch.tensor([1.0, -1.0])
x = torch.tensor([1.0, 2.0, 3.0])

print(W.shape, W.dtype)
z = W @ x + bias
print(z.tolist())

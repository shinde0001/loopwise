import torch

a = torch.tensor([1, 2])
b = torch.tensor([1.0, 2.0])
print(a.dtype, b.dtype)
print((a / 2).tolist(), (a // 2).tolist())

try:
    torch.tensor([1, 2], requires_grad=True)
except RuntimeError:
    print("whole numbers cannot have slopes")

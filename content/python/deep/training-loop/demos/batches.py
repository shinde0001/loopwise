import torch

torch.manual_seed(0)
order = torch.randperm(10)
print("order", order.tolist())
for start in range(0, 10, 4):
    print("batch", order[start:start + 4].tolist())

import torch

target = float(input())
steps = int(input())
w = torch.tensor(0.0, requires_grad=True)

# Each step: loss = (w - target) ** 2, rate 0.25
print(f"w {w.item():.3f}")

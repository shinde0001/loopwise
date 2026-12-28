import torch

target = float(input())
steps = int(input())
w = torch.tensor(0.0, requires_grad=True)

for _ in range(steps):
    loss = (w - target) ** 2
    loss.backward()
    with torch.no_grad():
        w -= 0.25 * w.grad
        w.grad = None
print(f"w {w.item():.3f}")

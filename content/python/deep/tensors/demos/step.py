import torch

w = torch.tensor(3.0, requires_grad=True)
for step in range(5):
    loss = (w * 2 - 10) ** 2
    loss.backward()
    with torch.no_grad():
        w -= 0.1 * w.grad
        w.grad = None
    print(f"step {step}: w {w.item():.3f} loss {loss.item():.3f}")

import torch
from torch import nn
from sklearn.datasets import load_digits
from sklearn.model_selection import train_test_split

digits = load_digits()
pixels = (digits.data / 16).astype("float32")
X_rest, X_test, y_rest, y_test = train_test_split(
    pixels, digits.target, test_size=360, random_state=0, stratify=digits.target)
X_train, X_val, y_train, y_val = train_test_split(
    X_rest, y_rest, test_size=287, random_state=0, stratify=y_rest)
print(len(X_train), len(X_val), len(X_test))

torch.manual_seed(0)
model = nn.Sequential(nn.Linear(64, 32), nn.ReLU(), nn.Linear(32, 10))
print(sum(p.numel() for p in model.parameters()), "numbers")

with torch.no_grad():
    scores = model(torch.from_numpy(X_val))
right = (scores.argmax(1) == torch.from_numpy(y_val)).sum().item()
print(f"untrained: {right} of {len(y_val)} right")

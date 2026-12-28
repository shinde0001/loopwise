import torch
from torch import nn
from sklearn.datasets import load_digits

digits = load_digits()
one = torch.tensor(digits.data[:1] / 16, dtype=torch.float32)

torch.manual_seed(0)
model = nn.Sequential(nn.Linear(64, 32), nn.ReLU(), nn.Linear(32, 10))
with torch.no_grad():
    scores = model(one)
    shares = torch.softmax(scores, dim=1)
print(one.shape, scores.shape)
print([round(v, 2) for v in shares[0].tolist()])
print("guess", scores.argmax(1).item(), "right answer", digits.target[0])

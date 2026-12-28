import torch
from torch import nn
from sklearn.datasets import load_digits
from sklearn.model_selection import train_test_split

digits = load_digits()
pixels = (digits.data / 16).astype("float32")
X_rest, X_test, y_rest, y_test = train_test_split(
    pixels, digits.target, test_size=360, random_state=0, stratify=digits.target)
split = train_test_split(X_rest, y_rest, test_size=287, random_state=0, stratify=y_rest)
X_train, X_val, y_train, y_val = [torch.from_numpy(a) for a in split]

torch.manual_seed(0)
model = nn.Sequential(nn.Linear(64, 32), nn.ReLU(), nn.Linear(32, 10))
loss_fn = nn.CrossEntropyLoss()
optimizer = torch.optim.SGD(model.parameters(), lr=0.1)


def report(epoch):
    with torch.no_grad():
        loss = loss_fn(model(X_train), y_train).item()
        right = (model(X_val).argmax(1) == y_val).sum().item()
    print(f"epoch {epoch:2d}: loss {loss:.3f}, validation {right} of {len(y_val)}")


report(0)
for epoch in range(1, 21):
    order = torch.randperm(len(X_train))
    for start in range(0, len(X_train), 32):
        batch = order[start:start + 32]
        optimizer.zero_grad()
        loss = loss_fn(model(X_train[batch]), y_train[batch])
        loss.backward()
        optimizer.step()
    if epoch in [1, 2, 5, 10, 20]:
        report(epoch)

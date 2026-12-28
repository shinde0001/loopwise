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


def train(hidden, kind, rate, X, y, epochs=20):
    torch.manual_seed(0)
    model = nn.Sequential(nn.Linear(64, hidden), nn.ReLU(), nn.Linear(hidden, 10))
    optimizer = kind(model.parameters(), lr=rate)
    for epoch in range(epochs):
        order = torch.randperm(len(X))
        for start in range(0, len(X), 32):
            batch = order[start:start + 32]
            optimizer.zero_grad()
            nn.CrossEntropyLoss()(model(X[batch]), y[batch]).backward()
            optimizer.step()
    return model


def right(model, X, y):
    model.eval()
    with torch.no_grad():
        return (model(X).argmax(1) == y).sum().item()


few_X, few_y = X_train[:100], y_train[:100]
loss_fn = nn.CrossEntropyLoss()
for epochs in [10, 30, 100, 300]:
    model = train(32, torch.optim.SGD, 0.1, few_X, few_y, epochs)
    with torch.no_grad():
        a = loss_fn(model(few_X), few_y).item()
        b = loss_fn(model(X_val), y_val).item()
    print(f"{epochs:3d} epochs: train loss {a:.3f} ({right(model, few_X, few_y)}/100), "
          f"validation loss {b:.3f} ({right(model, X_val, y_val)}/287)")

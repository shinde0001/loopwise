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


X_test, y_test = torch.from_numpy(X_test), torch.from_numpy(y_test)
model = train(64, torch.optim.Adam, 0.01, X_train, y_train)
with torch.no_grad():
    guess = model(X_test).argmax(1)
wrong = guess != y_test
print("wrong:", int(wrong.sum()))
for digit in range(10):
    count = int((wrong & (y_test == digit)).sum())
    print(f"digit {digit}: {count} wrong " + "#" * count)

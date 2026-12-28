import torch
import torch.nn as nn
from sklearn.datasets import load_digits
from sklearn.model_selection import train_test_split

digits = load_digits()
x = (digits.data / 16).astype("float32").reshape(-1, 1, 8, 8)
x_rest, x_test, y_rest, y_test = train_test_split(x, digits.target, test_size=360, random_state=0, stratify=digits.target)
split = train_test_split(x_rest, y_rest, test_size=287, random_state=0, stratify=y_rest)
x_train, x_val, y_train, y_val = [torch.from_numpy(a) for a in split]
x_test, y_test = torch.from_numpy(x_test), torch.from_numpy(y_test)


def make_net():
    torch.manual_seed(0)
    return nn.Sequential(
        nn.Conv2d(1, 8, 3, padding=1), nn.ReLU(), nn.MaxPool2d(2),
        nn.Conv2d(8, 16, 3, padding=1), nn.ReLU(), nn.MaxPool2d(2),
        nn.Flatten(), nn.Linear(64, 10))


def right(net, pictures, labels):
    with torch.no_grad():
        return int((net(pictures).argmax(1) == labels).sum())


def train(net, pictures, labels, epochs, rate=0.01, show=()):
    optimizer = torch.optim.Adam(net.parameters(), lr=rate)
    loss_of = nn.CrossEntropyLoss()
    for epoch in range(1, epochs + 1):
        order = torch.randperm(len(pictures))
        for start in range(0, len(pictures), 32):
            batch = order[start:start + 32]
            optimizer.zero_grad()
            loss = loss_of(net(pictures[batch]), labels[batch])
            loss.backward()
            optimizer.step()
        if epoch in show:
            print(f"epoch {epoch:2d}  train {right(net, pictures, labels)}  val {right(net, x_val, y_val)}")


def shift(pictures, down, right_by):
    out = torch.zeros_like(pictures)
    out[:, :, max(down, 0):8 + min(down, 0), max(right_by, 0):8 + min(right_by, 0)] = \
        pictures[:, :, max(-down, 0):8 + min(-down, 0), max(-right_by, 0):8 + min(-right_by, 0)]
    return out


steps = [(0, 1), (0, -1), (1, 0), (-1, 0)]
more = torch.cat([x_train] + [shift(x_train, d, r) for d, r in steps])

plain = make_net()
train(plain, x_train, y_train, 15)
better = make_net()
train(better, more, y_train.repeat(5), 6)
for name, net in [("plain ", plain), ("copies", better)]:
    print(f"{name} test {right(net, x_test, y_test)} of {len(y_test)},",
          f"moved right {right(net, shift(x_test, 0, 1), y_test)}")

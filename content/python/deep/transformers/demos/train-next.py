import torch

torch.manual_seed(0)
text = "the bike is broken . the bike is new . the lock is broken . the bike is locked . "
words = text.split()
vocab = sorted(set(words))
ids = torch.tensor([vocab.index(word) for word in words])
now, after = ids[:-1], ids[1:]

model = torch.nn.Sequential(torch.nn.Embedding(len(vocab), 8), torch.nn.Linear(8, len(vocab)))
loss_function = torch.nn.CrossEntropyLoss()
optimizer = torch.optim.Adam(model.parameters(), lr=0.05)


def report(when):
    with torch.no_grad():
        chances = torch.softmax(model(torch.tensor([vocab.index("is")]))[0], dim=0)
        best = sorted(zip(chances.tolist(), vocab), reverse=True)[:3]
        print(when, "loss", round(loss_function(model(now), after).item(), 2))
        print("   after 'is':", [f"{word} {chance:.2f}" for chance, word in best])


report("before training")
for epoch in range(200):
    loss = loss_function(model(now), after)
    optimizer.zero_grad()
    loss.backward()
    optimizer.step()
report("after training ")

new = "the lock is new .".split()
x = torch.tensor([vocab.index(word) for word in new])
with torch.no_grad():
    print("loss on a new sentence:", round(loss_function(model(x[:-1]), x[1:]).item(), 2))

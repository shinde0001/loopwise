examples = int(input())
batch = int(input())
epochs = int(input())

per_epoch = len(range(0, examples, batch))
last = examples - (per_epoch - 1) * batch
print(f"{per_epoch} steps per epoch")
print(f"last batch {last}")
print(f"{per_epoch * epochs} steps")

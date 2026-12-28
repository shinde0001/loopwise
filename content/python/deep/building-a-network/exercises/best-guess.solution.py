import torch

rows = int(input())
scores = [[float(t) for t in input().split()] for _ in range(rows)]
answers = [int(t) for t in input().split()]

guesses = torch.tensor(scores).argmax(1)
right = (guesses == torch.tensor(answers)).sum().item()
print("guesses", guesses.tolist())
print(f"{right} of {rows} right")

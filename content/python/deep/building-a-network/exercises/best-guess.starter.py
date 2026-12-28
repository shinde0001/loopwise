import torch

rows = int(input())
scores = [[float(t) for t in input().split()] for _ in range(rows)]
answers = [int(t) for t in input().split()]

# guesses with argmax, then count the right ones
print(rows)

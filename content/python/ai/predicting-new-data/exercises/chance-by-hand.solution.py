import math

weights = [float(v) for v in input().split()]
bias = float(input())
values = [float(v) for v in input().split()]

score = bias + sum(w * v for w, v in zip(weights, values))
chance = 1 / (1 + math.exp(-score))
print("Chance:", round(chance, 2))

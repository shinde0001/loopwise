import math

z = 2
print(f"right: {1 / (1 + math.exp(-z)):.3f}")
print(f"wrong: {1 / 1 + math.exp(-z):.3f}")

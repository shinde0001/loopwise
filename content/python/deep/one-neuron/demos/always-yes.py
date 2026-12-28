import math

z = -4
p = 1 / (1 + math.exp(-z))
print(f"z {z}, p {p:.3f}")
print("p > 0:", p > 0)
print("p > 0.5:", p > 0.5)

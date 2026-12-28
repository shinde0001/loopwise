import math

name = input()
z = float(input())

if name == "step":
    out = 1 if z > 0 else 0
elif name == "relu":
    out = max(0, z)
else:
    out = 1 / (1 + math.exp(-z))
print(f"{out:.3f}")

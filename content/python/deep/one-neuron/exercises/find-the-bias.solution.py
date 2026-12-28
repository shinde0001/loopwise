import math

border = float(input())
weight = 2
bias = -weight * border
print(f"bias {bias + 0.0:.1f}")
for x in [border - 1, border, border + 1]:
    z = weight * x + bias
    print(f"{1 / (1 + math.exp(-z)):.3f}")

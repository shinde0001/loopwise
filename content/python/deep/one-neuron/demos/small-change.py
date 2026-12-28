import math

for weight in [1.0, 1.1, 1.2, 1.3]:
    z = weight * 2 + 2 * 0 - 3.5
    hard = 1 if z > 0 else 0
    smooth = 1 / (1 + math.exp(-z))
    print(f"weight {weight}: step {hard}, sigmoid {smooth:.3f}")

import math

score = float(input())
p = 1 / (1 + math.exp(-score))
print(f"p {p:.2f}")
print("leaves" if p >= 0.5 else "stays")

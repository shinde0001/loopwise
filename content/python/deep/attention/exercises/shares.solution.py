import math

scores = [float(word) for word in input().split()]

powers = [math.exp(s) for s in scores]
print(" ".join(f"{p / sum(powers):.2f}" for p in powers))

import math

a = [float(x) for x in input().split()]
b = [float(x) for x in input().split()]
dot = sum(x * y for x, y in zip(a, b))
# Print the cosine similarity, not the dot product.
print(f"{dot:.2f}")

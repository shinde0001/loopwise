import math

a = [float(x) for x in input().split()]
b = [float(x) for x in input().split()]
dot = sum(x * y for x, y in zip(a, b))
length_a = math.sqrt(sum(x * x for x in a))
length_b = math.sqrt(sum(y * y for y in b))
if length_a == 0 or length_b == 0:
    print("No direction")
else:
    print(f"{dot / (length_a * length_b):.2f}")

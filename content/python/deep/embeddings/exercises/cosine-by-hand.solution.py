import math

a = [float(word) for word in input().split()]
b = [float(word) for word in input().split()]

dot = sum(x * y for x, y in zip(a, b))
lengths = math.sqrt(sum(x * x for x in a)) * math.sqrt(sum(y * y for y in b))
if lengths == 0:
    print("no direction")
else:
    print(f"{dot / lengths:.2f}")

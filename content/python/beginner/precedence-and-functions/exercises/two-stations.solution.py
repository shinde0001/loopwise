import math

x1 = int(input())
y1 = int(input())
x2 = int(input())
y2 = int(input())

across = abs(x2 - x1)
up = abs(y2 - y1)

print(f"By street: {across + up}")
print(f"Straight: {math.sqrt(across ** 2 + up ** 2):.2f}")

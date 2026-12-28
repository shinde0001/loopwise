x = float(input())
y = float(input())
w1, b1, w2, b2 = [float(t) for t in input().split()]

h = max(0, w1 * x + b1)
p = w2 * h + b2
print(f"p {p:.2f}")
print(f"loss {(p - y) ** 2:.2f}")
